# AI Email Assistant

## Overview

AI Email Assistant is a full-stack application that helps users generate professional email replies using Artificial Intelligence. The project includes a Chrome Extension that integrates directly with Gmail, allowing users to generate context-aware email responses without leaving their inbox.

The extension reads the content of the received email and, upon clicking the **Generate Reply** button, sends the email content to the backend AI service. The AI-generated response is then automatically inserted into Gmail's reply box, allowing the user to review and send it instantly.

---
# AI Email Assistant

## Screenshots

### Web Application Interface

<img width="1301" height="936" alt="image" src="https://github.com/user-attachments/assets/aea9ecb4-8b96-48f1-8199-22720334bb84" />

### Gmail Extension Integration

<img width="1895" height="956" alt="image" src="https://github.com/user-attachments/assets/1833615b-9927-4dc7-b617-8eadf7ceb97d" />


## Features

* AI-powered email reply generation
* Direct integration with Gmail through a Chrome Extension
* One-click reply generation
* Automatic extraction of email content
* Automatic insertion of generated reply into Gmail compose box
* User-friendly and responsive interface
* Multiple reply tone support (Professional, Friendly, Formal, etc.)
* Real-time communication between frontend and backend

---

## Tech Stack

### Frontend

* React.js
* JavaScript
* HTML5
* CSS3

### Backend

* Java
* Spring Boot
* REST APIs

### AI Integration

* Gemini API / AI Model

### Browser Extension

* Chrome Extension (Manifest V3)

---

## How It Works

1. User opens an email in Gmail.
2. The Chrome Extension injects a **Generate Reply** button into the Gmail interface.
3. The extension extracts the email content.
4. The content is sent to the Spring Boot backend.
5. The backend communicates with the AI model to generate a suitable response.
6. The generated reply is returned to the extension.
7. The extension automatically inserts the reply into Gmail's compose box.
8. The user can review and send the email.

---

## Project Architecture

Gmail → Chrome Extension → Spring Boot Backend → AI Model → Generated Reply → Gmail Compose Box

---

## Installation

### Backend

```bash
git clone <repository-url>
cd backend
mvn spring-boot:run
```

### Frontend

```bash
cd frontend
npm install
npm start
```

### Chrome Extension

1. Open Chrome.
2. Navigate to `chrome://extensions/`.
3. Enable Developer Mode.
4. Click "Load Unpacked".
5. Select the extension folder.
6. Open Gmail and start generating AI-powered replies.

---

## Future Enhancements

* Support for multiple AI providers
* Custom reply templates
* Reply history management
* Multi-language support
* Email summarization
* Smart tone suggestions
* Personalized response generation

---

## Author

Suraj Rathod

Computer Science Engineering Student | Java Full Stack Developer | React & Spring Boot Enthusiast
