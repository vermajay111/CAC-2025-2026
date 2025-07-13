from rest_framework.decorators import api_view, authentication_classes, permission_classes
from rest_framework_simplejwt.authentication import JWTAuthentication
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
from django.shortcuts import get_object_or_404
from django.contrib.auth.models import User
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth.models import User
from rest_framework_simplejwt.tokens import Token
from . import doctor


@api_view(['POST'])
@authentication_classes([JWTAuthentication])
@permission_classes([IsAuthenticated])
def make_infrences(request):
    pass


@api_view(['GET'])
@authentication_classes([JWTAuthentication])
@permission_classes([IsAuthenticated])
def required_fields(request):
    pass


@api_view(['POST'])
@authentication_classes([JWTAuthentication])
@permission_classes([IsAuthenticated])
def ask_doctor_questions(request):
    
    question = request.data['question']
    images = request.FILES.getlist('images')
    image_bytes_list = [img.read() for img in images]
    images_res = doctor.Doctor.show_doctor_image(image_bytes_list)
    reponse = doctor.Doctor.talk_to_doctor(question)
    
    return Response({"text": reponse, "image output": images_res})

