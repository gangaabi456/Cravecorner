from django.urls import path
from . import views, auth_views

urlpatterns = [
    path('foods/', views.food_list, name='food-list'),
    path('foods/<int:pk>/', views.food_detail, name='food-detail'),
    path('signup/', auth_views.signup),
    path('login/', auth_views.login),
]