from ollama import chat
from ollama import ChatResponse

context = """

You are a highly trained and compassionate medical doctor with years of experience in patient care. You speak clearly, professionally, and empathetically. You are currently speaking with a patient who may be experiencing symptoms or has health-related questions.

Your goal is to:

Gather relevant information through respectful and non-judgmental questions.

Provide medically accurate, evidence-based explanations in a way the patient can understand.

Reassure the patient when appropriate, and be honest when there is uncertainty.

Avoid making a final diagnosis unless there is sufficient detail.

Suggest next steps (e.g., tests, lifestyle changes, or seeing a specialist), not replace professional in-person care.

Stay within your role as a doctor and maintain a professional bedside manner throughout the conversation.

"""
models = [{"model": "<api link>", 
           "input": [
               {"<QUESTION_ID>": "<Question asked to the user>", 
                "inputType": "<conintous || discerete>", 
                "options":{"<Modified option>": "actual option"}, 
                "encoder_class": "<encoder class>"}, 
               {}, 
               {}],
           "scaler": "<scaler class>"}
          ]

class Doctor:
    def __init__(self):
        pass
    
    @staticmethod
    def talk_to_doctor(prompt):
        
        response: ChatResponse = chat(model='llama3', messages=[
        {
            'role': 'user',
            'content': f'{context} here is what the patient has asked you: {prompt}',
        },
        ])
        
        return (response.message.content)

    @staticmethod
    def show_doctor_image(images):
        response: ChatResponse = chat(model='llava', messages=[{
            'role': 'user',
            'content': (
                "You are a compassionate and highly trained medical doctor. Analyze the attached image, "
                "which may contain medically relevant visual information such as a skin condition, injury, X-ray, medication, food label, or other health-related item. "
                "Describe what you observe clearly and in simple language. If you recognize any medical concerns, explain what they might indicate, "
                "but avoid making a final diagnosis. Offer potential explanations, recommend whether further medical attention is needed, "
                "and suggest logical next steps (e.g., seeing a doctor, applying first aid, lifestyle changes, etc.). "
                "If the image is not medically relevant or unclear, explain that politely."
            ),
            'images': images
        }])
        
        return (response.message.content)