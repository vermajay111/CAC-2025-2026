# CheckUp App

**CheckUp** is a modern health reporting and AI-assisted doctor chat application. Users can fill out a health questionnaire, generate predictive health reports, and interact with an AI-powered virtual doctor for personalized insights.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Usage](#usage)
- [Contributing](#contributing)
- [License](#license)

---

## Features

- **Dynamic Questionnaire** – Fetch questions from the backend dynamically.
- **Health Report Generation** – Predictive analytics powered by Scikit-Learn models.
- **Doctor AI Chat** – AI-assisted chat using OpenRouter/OpenAI API.
- **Persistent State** – Saves form responses and chat history to `localStorage`.
- **Responsive UI** – Modern interface with Tailwind CSS & Shadcn UI.
- **Typing Indicators & Loading States** – Smooth user experience.
- **Downloadable Reports** – Users can download their health reports.

---

## Tech Stack

### Frontend
- **React 18**
- **Vite**
- **Tailwind CSS**
- **Shadcn UI**
- **React Query** – API state management
- **React Router**
- **Axios** – API requests with token refresh
- **Lucide React** – Icons

### Backend
- **Django REST Framework** – REST API for health data and questions
- **Scikit-Learn** – Predictive models for heart attack, stroke, etc.
- **OpenRouter / OpenAI GPT** – AI-assisted doctor chat
- **PostgreSQL / SQLite** – Database for storing user responses (depending on setup)

---

## Project Structure

```text
src/
├─ components/
│  ├─ custom/
│  │  └─ navbar/
│  │     └─ app-sidebar.jsx
│  ├─ ui/
│  │  ├─ breadcrumb/
│  │  ├─ card/
│  │  ├─ button/
│  │  └─ progress/
├─ pages/
│  ├─ Questions.jsx
│  ├─ Results.jsx
│  └─ Loading.jsx
├─ utils/
│  └─ TokenRefresh.js
├─ App.jsx
└─ main.jsx
backend/
├─ manage.py
├─ checkup/
├─ api/
│  ├─ models.py
│  ├─ serializers.py
│  ├─ views.py
│  └─ urls.py
