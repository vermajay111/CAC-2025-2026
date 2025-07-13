from django.urls import path, include

from . import views

urlpatterns = [

    path("send_message_to_doctor", views.ask_doctor_questions , name='logout'),
]
