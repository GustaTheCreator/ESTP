from django.contrib.auth import authenticate, login as session_login, logout as session_logout
from django.db.models import Count, Q
from django.shortcuts import get_object_or_404
from django.views.decorators.csrf import csrf_protect
from rest_framework import mixins, viewsets
from rest_framework.decorators import api_view, permission_classes
from rest_framework.pagination import PageNumberPagination
from rest_framework.permissions import AllowAny, IsAdminUser, IsAuthenticated
from rest_framework.response import Response

from api.serializer import LoanRequestSerializer, UserSerializer
from base.models import LoanRequest


class LoanPagination(PageNumberPagination):
    page_size = 10


class LoanRequestViewSet(mixins.ListModelMixin, mixins.CreateModelMixin,
                         mixins.RetrieveModelMixin, viewsets.GenericViewSet):
    serializer_class = LoanRequestSerializer
    pagination_class = LoanPagination

    def get_queryset(self):
        loans = LoanRequest.objects.order_by("-created_at", "-pk")
        return loans if self.request.user.is_staff else loans.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


@api_view(["POST"])
@permission_classes([AllowAny])
@csrf_protect
def login(request):
    user = authenticate(request, username=request.data.get("username"), password=request.data.get("password"))
    if user is None:
        return Response({"detail": "Invalid credentials."}, status=400)
    session_login(request, user)
    return Response({"username": user.username, "is_staff": user.is_staff})


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def current_user(request):
    return Response({"username": request.user.username, "is_staff": request.user.is_staff})


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def logout(request):
    session_logout(request)
    return Response(status=204)


@api_view(["POST"])
@permission_classes([AllowAny])
@csrf_protect
def register(request):
    serializer = UserSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    serializer.save()
    return Response(serializer.data, status=201)


@api_view(["PATCH"])
@permission_classes([IsAdminUser])
def update_loan_status(request, pk):
    status = request.data.get("status")
    if not isinstance(status, str) or status.upper() not in dict(LoanRequest.STATUS_CHOICES):
        return Response({"detail": "Invalid status."}, status=400)
    loan = get_object_or_404(LoanRequest, pk=pk)
    loan.status = status.upper()
    loan.save(update_fields=["status", "updated_at"])
    return Response(LoanRequestSerializer(loan).data)


@api_view(["DELETE"])
@permission_classes([IsAuthenticated])
def cancel_loan_request(request, pk):
    canceled, _ = LoanRequest.objects.filter(
        pk=pk, user=request.user, status__iexact="pending"
    ).delete()
    if not canceled:
        return Response({"detail": "Pending loan request not found."}, status=404)
    return Response(status=204)


@api_view(["GET"])
@permission_classes([IsAdminUser])
def loan_statistics(request):
    return Response(LoanRequest.objects.aggregate(
        total=Count("pk"),
        pending=Count("pk", filter=Q(status__iexact="pending")),
        approved=Count("pk", filter=Q(status__iexact="approved")),
        rejected=Count("pk", filter=Q(status__iexact="rejected")),
    ))


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def faceRecognition(request):
    return Response({"detail": "Face recognition is unavailable in this demo."}, status=503)
