from django.db import models

class Question(models.Model): 
    usable_id = models.IntegerField() 
    question = models.TextField() 
    type = models.TextField() 
    column = models.TextField()
    options = models.TextField(null=True, default=None)
    def __str__(self): 
        return f"{self.usable_id}: {self.question[:50]}"