from secrets import token_urlsafe

from django.contrib.auth import get_user_model
from django.http import HttpRequest
from django.middleware.csrf import get_token
from rest_framework.test import APIClient, APITestCase

from base.models import LoanRequest


class LoanWorkflowTests(APITestCase):
    def setUp(self):
        self.client = APIClient(enforce_csrf_checks=True)
        self.password = token_urlsafe(24)
        request = HttpRequest()
        get_token(request)
        self.client.cookies["csrftoken"] = request.META["CSRF_COOKIE"]

    def submit(self, method, url, data=None):
        send = getattr(self.client, method)
        options = {"HTTP_X_CSRFTOKEN": self.client.cookies["csrftoken"].value}
        if data is not None:
            options.update(data=data, format="json")
        return send(url, **options)

    def test_registration_login_and_loan(self):
        self.assertEqual(self.client.get("/api/loan-requests/").status_code, 403)
        credentials = {"username": "applicant", "password": self.password}
        self.assertEqual(self.client.post("/api/login/", credentials, format="json").status_code, 403)
        registration = self.submit("post", "/api/register/", dict(credentials, email="applicant@example.test"))
        self.assertEqual(registration.status_code, 201)
        self.assertNotIn("password", registration.data)
        self.assertEqual(self.submit("post", "/api/login/", credentials).status_code, 200)
        self.assertEqual(self.client.get("/api/session/").data["username"], "applicant")

        request = {"amount": "250.00", "duration_months": 2}
        url = "/api/loan-requests/"
        self.assertEqual(self.submit("post", url, dict(request, amount="0")).status_code, 400)
        self.assertEqual(self.submit("post", url, dict(request, duration_months=0)).status_code, 400)
        created = self.submit("post", url, dict(request, status="APPROVED", credit_score=800))
        self.assertEqual(created.status_code, 201)
        self.assertEqual(created.data["status"], "PENDING")
        self.assertIsNone(created.data["credit_score"])
        self.assertEqual(self.client.get(url).data["count"], 1)
        loan_url = f'{url}{created.data["id"]}/'
        self.assertEqual(self.client.get(loan_url).data["user_name"], "applicant")
        self.assertEqual(self.submit("patch", loan_url + "update-status/", {"status": "approved"}).status_code, 403)
        self.assertEqual(self.submit("delete", loan_url + "cancel/").status_code, 204)
        self.assertEqual(self.submit("post", "/api/logout/").status_code, 204)
        self.assertEqual(self.client.get("/api/session/").status_code, 403)

    def test_owner_and_staff_access(self):
        users = get_user_model().objects
        owner = users.create_user(username="owner", email="owner@example.test")
        loan = LoanRequest.objects.create(user=owner, amount=250, duration_months=2)
        url = f"/api/loan-requests/{loan.pk}/"
        other = users.create_user(username="other", email="other@example.test")
        self.client.force_login(other)
        self.assertEqual(self.client.get(url).status_code, 404)
        self.assertEqual(self.submit("delete", url + "cancel/").status_code, 404)
        self.assertEqual(self.client.get("/api/loan-requests/statistics/").status_code, 403)

        staff = users.create_user(username="staff", email="staff@example.test", is_staff=True)
        self.client.force_login(staff)
        self.assertEqual(self.client.get(url).status_code, 200)
        self.assertEqual(self.submit("patch", url + "update-status/", {"status": "approved"}).data["status"], "APPROVED")
        self.assertEqual(self.client.get("/api/loan-requests/statistics/").data["approved"], 1)
        self.assertEqual(self.submit("post", "/api/rekognition/", {}).status_code, 503)
