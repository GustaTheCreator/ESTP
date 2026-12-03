from django.contrib.auth import get_user_model, password_validation
from django.utils import timezone
from rest_framework import serializers

from base.models import LoanRequest


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = get_user_model()
        fields = ["id", "username", "password", "email"]
        extra_kwargs = {"password": {"write_only": True, "trim_whitespace": False}}

    def validate(self, attrs):
        user = self.Meta.model(username=attrs["username"], email=attrs["email"])
        password_validation.validate_password(attrs["password"], user)
        return attrs

    def create(self, validated_data):
        return self.Meta.model.objects.create_user(**validated_data)


class LoanRequestSerializer(serializers.ModelSerializer):
    user_name = serializers.CharField(source="user.username", read_only=True)

    class Meta:
        model = LoanRequest
        fields = [
            "id", "amount", "duration_months", "status", "created_at", "updated_at",
            "credit_score", "user_name", "interview_needed", "interview_date", "deadline",
        ]
        read_only_fields = ["status", "credit_score", "interview_needed", "interview_date"]
        extra_kwargs = {"duration_months": {"min_value": 1}}

    def validate_amount(self, amount):
        if amount <= 0:
            raise serializers.ValidationError("Amount must be positive.")
        return amount

    def validate_deadline(self, deadline):
        if deadline and deadline < timezone.now():
            raise serializers.ValidationError("Deadline cannot be in the past.")
        return deadline
