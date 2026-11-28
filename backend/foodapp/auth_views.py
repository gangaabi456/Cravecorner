# Save as backend/foodapp/auth_views.py
from django.contrib.auth import authenticate
from django.contrib.auth.models import User
from rest_framework import status
from rest_framework.authtoken.models import Token
from rest_framework.decorators import api_view
from rest_framework.response import Response


def user_payload(user):
    token, _ = Token.objects.get_or_create(user=user)
    return {
        "token": token.key,
        "username": user.username,
        "email": user.email,
        "is_admin": user.is_staff,
    }


@api_view(["POST"])
def signup(request):
    username = request.data.get("username", "").strip()
    email = request.data.get("email", "").strip()
    password = request.data.get("password", "")

    if not username or not password:
        return Response({"error": "Username and password are required."}, status=status.HTTP_400_BAD_REQUEST)
    if len(password) < 6:
        return Response({"error": "Password must be at least 6 characters."}, status=status.HTTP_400_BAD_REQUEST)
    if User.objects.filter(username__iexact=username).exists():
        return Response({"error": "This username is already taken."}, status=status.HTTP_400_BAD_REQUEST)

    user = User.objects.create_user(username=username, email=email, password=password)
    return Response(user_payload(user), status=status.HTTP_201_CREATED)


@api_view(["POST"])
def login(request):
    user = authenticate(
        username=request.data.get("username", "").strip(),
        password=request.data.get("password", ""),
    )
    if user is None:
        return Response({"error": "Wrong username or password."}, status=status.HTTP_400_BAD_REQUEST)
    return Response(user_payload(user))