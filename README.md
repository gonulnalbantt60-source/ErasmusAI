# ErasmusAI – AI-Powered Erasmus Student Assistant

## Project Overview

ErasmusAI is an AI-powered web application developed to support Erasmus students before, during, and after their mobility period.

The project combines Google's Gemini API with a custom Mini-RAG (Retrieval-Augmented Generation) architecture and a specialized Erasmus knowledge base. By retrieving relevant Erasmus documents before generating responses, the system provides more accurate, contextual, and personalized guidance for students.

ErasmusAI assists users with academic procedures, Erasmus documentation, accommodation, grants, insurance, emergency situations, and general mobility-related processes through a modern conversational interface.

## Key Features

### AI-Powered Assistance

* Google Gemini API integration
* Context-aware conversations
* Personalized recommendations
* Natural language interaction

### Mini-RAG Architecture

* Custom Erasmus knowledge base
* Keyword-based document retrieval
* Context enrichment before AI generation
* Improved response accuracy

### Student Profile Memory

* Country detection
* City detection
* Mobility duration tracking
* Personalized Erasmus guidance

### Dynamic Agent System

Depending on the user's query, ErasmusAI automatically switches between specialized assistant modes:

* Academic Advisor
* Document Assistant
* Grant Advisor
* Accommodation Advisor
* Emergency Support
* Country Guide

### Erasmus Knowledge Base

The knowledge base contains Erasmus-related documents including:

* Learning Agreement
* Grant Agreement
* Course Changes
* Accommodation Information
* Insurance Information
* Visa and Residence Procedures
* Before Mobility Guide
* After Mobility Guide
* Certificate of Arrival
* Certificate of Attendance
* Transcript of Records
* Emergency Support
* ESN Student Life
* Poland Guide
* Coordinator Support

## Technologies Used

### Frontend

* HTML5
* CSS3
* JavaScript

### Backend

* Node.js
* Express.js

### Artificial Intelligence

* Google Gemini API
* Gemini 2.5 Flash Lite

### Software Architecture

* Mini-RAG Architecture
* Retrieval-Based Knowledge System
* Client-Server Architecture

## System Architecture

```text
User Question
      │
      ▼
Frontend Interface
      │
      ▼
Node.js Backend
      │
      ▼
Retriever Module
      │
      ▼
Knowledge Base
      │
      ▼
Gemini API
      │
      ▼
Personalized Response
```

The retriever module selects the most relevant Erasmus document based on the user's query and provides this context to the Gemini model. This approach improves answer quality and reduces hallucinations.

## Project Structure

```text
ErasmusAI
│
├── backend
│   ├── knowledge
│   ├── server.js
│   ├── retriever.js
│   ├── agentHelper.js
│   └── package.json
│
├── frontend
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── screenshots
│
└── README.md
```

## Installation

### Clone Repository

```bash
git clone https://github.com/gonulnalbantt60-source/ErasmusAI.git
```

### Install Dependencies

```bash
cd backend
npm install
```

### Configure Environment Variables

Create a `.env` file inside the backend directory:

```env
GEMINI_API_KEY=YOUR_API_KEY
```

### Start Backend Server

```bash
node server.js
```

### Launch Frontend

Open:

```text
frontend/index.html
```

in your preferred web browser.

## Example Questions

* What is a Learning Agreement?
* What documents do I need before mobility?
* How can I change my courses?
* What should I do after Erasmus?
* How does the Grant Agreement work?
* What should I do if I lose my passport?
* How can I obtain my Transcript of Records?

## Screenshots

* Home Page
* Document Assistant
* Grant Advisor
* Student Profile Memory
* Emergency Support
* Mini-RAG Demonstration

## Future Improvements

Potential future developments include:

* User authentication system
* Database integration
* PDF document processing
* Multilingual support
* Mobile application
* Advanced RAG implementation
* Vector database integration
* University-specific knowledge bases

## Author

**Gönül Nalbant**

Computer Engineering Student

## License

This project was developed for academic purposes as part of the Individual Project course.
