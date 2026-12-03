from django.urls import include, path
from rest_framework.routers import DefaultRouter

from api import views

router = DefaultRouter()
router.register("loan-requests", views.LoanRequestViewSet, basename="loan-requests")

urlpatterns = [
    path("login/", views.login, name="login"),
    path("session/", views.current_user, name="session"),
    path("logout/", views.logout, name="logout"),
    path("register/", views.register, name="register"),
    path("rekognition/", views.faceRecognition, name="rekognition"),
    path("loan-requests/statistics/", views.loan_statistics, name="loan-statistics"),
    path("loan-requests/<int:pk>/update-status/", views.update_loan_status, name="update-loan-status"),
    path("loan-requests/<int:pk>/cancel/", views.cancel_loan_request, name="cancel-loan-request"),
    path("", include(router.urls)),
]
