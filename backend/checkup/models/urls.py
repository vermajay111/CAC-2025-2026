from django.urls import path, include

from . import views

urlpatterns = [

    path("make_general_infrence", views.make_general_infrence),
    path("send_questions", views.send_questions),
]
