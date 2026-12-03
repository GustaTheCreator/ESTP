from django.contrib import admin
from django.urls import include, path
from django.views.decorators.csrf import ensure_csrf_cookie
from django.views.generic import TemplateView

frontend = ensure_csrf_cookie(TemplateView.as_view(template_name="index.html"))

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/", include("api.urls")),
    path("robots.txt", TemplateView.as_view(template_name="robots.txt", content_type="text/plain")),
    path("", frontend),
    path("login/", frontend),
    path("register/", frontend),
    path("loan-requests/", frontend),
    path("loan-status/", frontend),
    path("loan-details/<int:id>/", frontend),
    path("loan-requests-manager/", frontend),
    path("loan-simulator/", frontend),
    path("interview-scheduler/", frontend),
    path("recognition/", frontend),
    path("staff/", frontend),
]
