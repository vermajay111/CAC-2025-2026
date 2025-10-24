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
from .models import Question
from .serializers import QuestionSerializer
import joblib
import numpy as np
from .api import ask_openrouter
from .metadata import models


@api_view(['POST'])
def make_general_infrence(request):
    print(request.data)
    predictions = []

    for model_index, model in enumerate(models):
        argument = []
        data_required_ids = model.get("data_required_ids", {})

        for item in request.data:
            item_id = str(item.get("id"))
            if item_id not in data_required_ids:
                continue

            encoder_path = data_required_ids.get(item_id)
            val = item.get("value")

            if encoder_path:
                try:
                    encoder = joblib.load(encoder_path)
                    val = encoder.transform([val])[0]
                except:
                    val = 0

            try:
                val = float(val)
            except:
                val = 0.0

            argument.append(val)

        argument = np.array([argument], dtype=float)

        try:
            ml_model = joblib.load(model["file_path"])
            class_probabilities = ml_model.predict_proba(argument)[0]

            if len(class_probabilities) == 1:
                confidence = float(class_probabilities[0]) * 100
                predicted_index = 0
            else:
                predicted_index = np.argmax(class_probabilities)
                confidence = float(class_probabilities[predicted_index]) * 100

            predicted_class = ml_model.classes_[predicted_index]
        except:
            continue

        if confidence >= 75:
            detection_category = "Severe"
        elif confidence >= 50:
            detection_category = "Moderate"
        elif confidence >= 25:
            detection_category = "Mild"
        else:
            detection_category = "Low"

        question_doctor_summary = (
            f"This is all of the user data: {request.data}. "
            f"This prediction was made regarding their health, specifically: {model['Category Prediction']}. "
            f"Analyze this in detail and summarize it in layman's terms."
        )
        minimize_risk_doctor = f"{question_doctor_summary} Based on this, explain how they can minimize their condition."
        visit_risk = f"{minimize_risk_doctor} Also, advise which type of doctor they should visit and possible diagnostic steps."


        try:
            doctor_response = ask_openrouter(question_doctor_summary)
            how_to_minimize = ask_openrouter(minimize_risk_doctor)
            visit = ask_openrouter(visit_risk)
        except:
            doctor_response = how_to_minimize = visit = "Error generating AI responses."

        result = {
            "id": model_index,
            "column": model.get("Category Prediction", "Unknown"),
            "icon": {"name": model.get("icon", ""), "color": model.get("color", "#000")},
            "detection_catogery": detection_category,
            "predicted_class": str(predicted_class),
            "percent_confident": confidence,
            "doctor_reponse": doctor_response,
            "how_to_mimize": how_to_minimize,
            "visit": visit,
        }

        predictions.append(result)
        
    print(predictions)
    return Response({"predictions": predictions}, status=status.HTTP_200_OK)
    
@api_view(['GET'])
def send_questions(request):
    questions = Question.objects.all()
    serializer = QuestionSerializer(questions, many=True)
    return Response({"questions": serializer.data})