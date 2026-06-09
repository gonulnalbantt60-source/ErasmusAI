# ErasmusAI – AI-Powered Erasmus Student Assistant

## Project Overview

ErasmusAI is an AI-powered web application designed to assist Erasmus students before, during, and after their mobility period.

The system combines Google's Gemini API with a custom Mini-RAG (Retrieval-Augmented Generation) architecture and a specialized Erasmus knowledge base. ErasmusAI provides personalized guidance regarding Erasmus documents, academic procedures, accommodation, grants, insurance, emergency situations, and mobility-related processes.

The goal of the project is to simplify Erasmus procedures and provide students with quick access to reliable information through a modern conversational interface.

---

## Features

### AI-Powered Assistance

* Google Gemini API integration
* Personalized responses
* Context-aware conversations

### Mini-RAG Architecture

* Custom Erasmus knowledge base
* Document retrieval system
* Improved answer accuracy

### Student Profile Memory

* Country tracking
* City tracking
* Mobility duration tracking
* Personalized recommendations

### Dynamic Agent Modes

* Academic Advisor
* Document Assistant
* Grant Advisor
* Accommodation Advisor
* Emergency Support
* Country Guide

### Erasmus Knowledge Base

The system contains dedicated Erasmus documents including:

* Learning Agreement
* Grant Agreement
* Course Changes
* Accommodation
* Insurance
* Visa and Residence
* Before Mobility
* After Mobility
* Certificate of Arrival
* Certificate of Attendance
* Transcript of Records
* Emergency Support
* ESN Student Life
* Poland Guide
* Coordinator Support

---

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

### Architecture

* Mini-RAG
* Retrieval-Based Knowledge System
* Client-Server Architecture

---

## System Architecture

User Question
↓
Frontend Interface
↓
Node.js Backend
↓
Retriever Module
↓
Knowledge Base
↓
Gemini API
↓
Personalized Response

The retriever selects the most relevant Erasmus document before sending the request to Gemini. This improves response quality and reduces hallucinations.

---

## Installation

### Clone Repository

```bash
git clone https://github.com/gonulnalbantt60-source/ErasmusAI.git
```

### Install Backend Dependencies

```bash
cd backend
npm install
```

### Create Environment File

Create a `.env` file inside the backend folder:

```env
GEMINI_API_KEY=YOUR_API_KEY
```

### Start Backend

```bash
node server.js
```

### Run Frontend

Open:

```text
frontend/index.html
```

in your browser.

---

## Example Questions

* What is a Learning Agreement?
* What documents do I need before mobility?
* How can I change my courses?
* What should I do after Erasmus?
* How does the Grant Agreement work?
* What should I do if I lose my passport?

---

## Future Improvements

Potential future developments include:

* Database integration
* User authentication
* PDF document analysis
* Multilingual support
* Mobile application
* Vector database retrieval
* Advanced RAG implementation

---

## Author

**Gonul Nalbant**

Computer Engineering Student

---

## License

This project was developed for academic purposes as part of the Individual Project course.
