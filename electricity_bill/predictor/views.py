from django.shortcuts import render

from django.shortcuts import get_object_or_404
from rest_framework.response import Response
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from .models import Device
from .ml_model import predict_cost

@api_view(['GET', 'POST'])  # Allow GET and POST requests
def predict_bill(request):
    if request.method == 'GET':
        return Response({"message": "This is the electricity bill prediction API. Use POST to send data."})
    
    elif request.method == 'POST':
        # Example logic (modify this to fit your model)
        data = request.data
        if "device" not in data or "hours" not in data:
            return Response({"error": "Missing device or hours in request data"}, status=400)
        
        estimated_cost = float(data["hours"]) * 0.15  # Example calculation
        return Response({"estimated_cost": estimated_cost})

@api_view(['POST'])
def add_device(request):
    data = request.data
    device, created = Device.objects.get_or_create(name=data['name'], wattage=data['wattage'])
    return Response({'message': 'Device added successfully!' if created else 'Device already exists!'})

@api_view(['POST']) 
@permission_classes([IsAuthenticated])
def logout_view(request): 
    request.user.auth_token.delete() 
    return Response({"message": "Logged out successfully"})