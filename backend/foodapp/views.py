# from django.shortcuts import render
# from rest_framework.decorators import api_view
# from rest_framework.response import Response
# from rest_framework import status

# from .models import Food
# from .serializers import FoodSerializers

# @api_view(['GET','POST'])
# def food_list(request):
#     if request.method=='GET':
#         foods= Food.objects.all()
#         serializer=FoodSerializers(foods,many=True)
#         return Response(serializer.data)
    
#     elif request.method=='POST':
#         serializer=FoodSerializers(data=request.data)
#         if serializer.is_valid():
#             serializer.save()
#             return Response(serializer.data, status=status.HTTP_201_CREATED)
#         return Response(serializer.errors,status=status.HTTP_400_BAD_REQUEST)
    
    
    
# @api_view(['GET','PUT','DELETE'])
# def food_detail(request,pk):
#     try:
#         food=Food.objects.get(pk=pk)
#     except Food.DoesNotExist:
#         return Response(
#             {'error':'Food not found'},
#             status=status.HTTP_404_NOT_FOUND
#         )
        
#     if request.method=='GET':
#         serializer=FoodSerializers(food)
#         return Response(serializer.data)
#     elif request.method== 'PUT':
#         serializer=FoodSerializers(food,data=request.data)
#         if serializer.is_valid():
#             serializer.save()
#             return Response(serializer.data)
#         return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
#     elif request.method=='DELETE':
#         food.delete()
#         return Response(status=status.HTTP_204_NO_CONTENT)
    
    
        

        

from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import BasePermission, SAFE_METHODS
from rest_framework.response import Response

from .models import Food
from .serializers import FoodSerializers


# Everyone can view dishes. Only admin (staff) users can add, edit or delete.
class IsAdminOrReadOnly(BasePermission):
    def has_permission(self, request, view):
        return request.method in SAFE_METHODS or bool(
            request.user and request.user.is_staff
        )


@api_view(['GET', 'POST'])
@permission_classes([IsAdminOrReadOnly])
def food_list(request):
    if request.method == 'GET':
        foods = Food.objects.all()
        serializer = FoodSerializers(foods, many=True)
        return Response(serializer.data)

    elif request.method == 'POST':
        serializer = FoodSerializers(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET', 'PUT', 'DELETE'])
@permission_classes([IsAdminOrReadOnly])
def food_detail(request, pk):
    try:
        food = Food.objects.get(pk=pk)
    except Food.DoesNotExist:
        return Response(
            {'error': 'Food not found'},
            status=status.HTTP_404_NOT_FOUND
        )

    if request.method == 'GET':
        serializer = FoodSerializers(food)
        return Response(serializer.data)

    elif request.method == 'PUT':
        serializer = FoodSerializers(food, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    elif request.method == 'DELETE':
        food.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)