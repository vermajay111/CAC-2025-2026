from rest_framework import serializers
from .models import Question
import json

class QuestionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Question
        fields = ['usable_id', 'question', 'type', 'column', 'options']

    def to_representation(self, instance):
        data = super().to_representation(instance)
        options = data.get("options")
        if options:
            try:
                data["options"] = json.loads(options)
            except (TypeError, json.JSONDecodeError):
                pass
        
        return data
