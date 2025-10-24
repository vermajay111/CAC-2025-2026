import os
import django
import json

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'checkup.settings')
django.setup()

from models.models import Question

json_file_path = os.path.join(os.path.dirname(__file__), 'questions.json')

with open(json_file_path, 'r', encoding='utf-8') as file:
    data = json.load(file)

questions = []
for item in data:
    if all(k in item for k in ("id", "question", "type", "column")):
        q = Question(
            usable_id=item["id"],
            question=item["question"],
            type=item["type"],
            column=item["column"],
            options=item.get("options", None)
        )
        questions.append(q)

if questions:
    Question.objects.bulk_create(questions, batch_size=1000)
    print(f"✅ Inserted {len(questions)} questions successfully.")
else:
    print("⚠️ No valid questions found in JSON.")
