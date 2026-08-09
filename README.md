````markdown
# 🤖 AI Chatbot — React + n8n + Google Gemini

A modern AI chatbot built with **React.js**, **n8n**, and **Google Gemini**.

The project demonstrates how a React frontend can communicate with an AI model through an n8n webhook-based automation workflow.

---

## 📸 Overview

This project provides a simple chatbot interface where users can send questions and receive AI-generated responses in real time.

The frontend is built with React, while n8n handles the backend automation and communication with Google Gemini.

### Architecture

```text
┌─────────────────┐
│                 │
│   React Client  │
│                 │
│  localhost:5173 │
│                 │
└────────┬────────┘
         │
         │ POST /webhook/chat
         │
         ▼
┌─────────────────┐
│                 │
│   n8n Webhook   │
│                 │
│  localhost:5678 │
│                 │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│                 │
│  Google Gemini  │
│   AI Model      │
│                 │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Edit Fields    │
│                 │
└────────┬────────┘
         │
         ▼
┌────────────────────────┐
│                        │
│ Respond to Webhook     │
│                        │
└────────┬───────────────┘
         │
         │ JSON Response
         ▼
┌─────────────────┐
│                 │
│   React Client  │
│                 │
│  Display Answer │
│                 │
└─────────────────┘
````

---

# ✨ Features

* 🤖 AI-powered chatbot
* ⚡ React-based frontend
* 🔗 n8n webhook integration
* 🧠 Google Gemini integration
* 📡 REST API communication
* 💬 Real-time chat interface
* ⌨️ Send messages using Enter key
* 📱 Responsive chat interface
* 🔄 Dynamic conversation display
* 🧩 Workflow-based AI automation
* 🔐 Separation between frontend and AI automation

---

# 🛠️ Tech Stack

## Frontend

* React.js
* Vite
* JavaScript
* HTML5
* CSS3

## Automation / Backend

* n8n
* Webhooks
* REST API

## AI

* Google Gemini

## Development Tools

* VS Code
* Git
* GitHub
* npm
* Chrome DevTools

---

# 📁 Project Structure

```text
ai-chatbot/
│
├── public/
│
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── ...
│
├── n8n/
│   └── workflow.json
│
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

---

# 🚀 Getting Started

Follow the steps below to run the project locally.

---

## 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/ai-chatbot.git
```

Navigate into the project:

```bash
cd ai-chatbot
```

---

# 2. Install Dependencies

Install the required React dependencies:

```bash
npm install
```

---

# 3. Start the React Application

Run the development server:

```bash
npm run dev
```

The React application will normally be available at:

```text
http://localhost:5173
```

Open it in your browser.

---

# 🔧 n8n Setup

This project uses n8n as the automation layer between React and Google Gemini.

Make sure n8n is installed on your system.

Start n8n:

```bash
n8n start
```

The n8n editor should be available at:

```text
http://localhost:5678
```

---

# 🔗 n8n Workflow

The workflow contains the following nodes:

```text
Webhook
   ↓
Message a Model
   ↓
Edit Fields
   ↓
Respond to Webhook
```

### Webhook

Configuration:

```text
HTTP Method: POST
Path: chat
Authentication: None
```

The production webhook URL is:

```text
http://localhost:5678/webhook/chat
```

---

# 📩 Request Format

The React application sends a POST request to the n8n webhook.

Example request:

```json
{
  "message": "What is React?"
}
```

The request is sent using JavaScript:

```javascript
const response = await fetch("http://localhost:5678/webhook/chat", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    message: userMessage,
  }),
});
```

---

# 🤖 Google Gemini

The n8n workflow passes the user's message to Google Gemini.

The prompt receives the message from the webhook:

```text
{{$json.body.message}}
```

Gemini processes the question and generates an AI response.

---

# 📤 Response Format

The `Respond to Webhook` node returns the AI response to the React application.

Example:

```json
{
  "reply": "React is a JavaScript library for building user interfaces."
}
```

The React application then displays:

```javascript
data.reply
```

inside the chat interface.

---

# 💬 Chat Flow

When a user types:

```text
What is React?
```

the complete flow is:

```text
User
  ↓
React Chat Interface
  ↓
POST Request
  ↓
n8n Webhook
  ↓
Google Gemini
  ↓
AI Generated Response
  ↓
Respond to Webhook
  ↓
React
  ↓
Chat Message
```

---

# ⚙️ React Message Handling

The application stores chat messages using React state.

Example:

```javascript
const [messages, setMessages] = useState([
  {
    role: "ai",
    text: "Hello Hassan! How can I help you today?",
  },
]);
```

When the user sends a message, it is added to the chat:

```javascript
setMessages((prev) => [
  ...prev,
  {
    role: "user",
    text: userMessage,
  },
]);
```

After receiving the AI response:

```javascript
setMessages((prev) => [
  ...prev,
  {
    role: "ai",
    text: data.reply,
  },
]);
```

---

# ⌨️ Keyboard Support

Users can send a message by pressing:

```text
Enter
```

The application listens for the Enter key:

```javascript
onKeyDown={(e) => {
  if (e.key === "Enter") {
    handleSend();
  }
}}
```

---

# 🔐 Environment Variables

If you add API keys or other sensitive information in the future, store them in environment variables.

Example:

```env
GEMINI_API_KEY=your_api_key_here
```

Do **not** commit `.env` files to GitHub.

The project includes a `.gitignore` file to prevent environment files and dependencies from being uploaded.

---

# 🚫 Important: Localhost

The current project is configured for local development.

React runs on:

```text
http://localhost:5173
```

n8n runs on:

```text
http://localhost:5678
```

Therefore, the chatbot currently requires both services to be running on the same computer.

The webhook:

```text
http://localhost:5678/webhook/chat
```

is a local development endpoint.

For production deployment, the n8n workflow needs to be hosted on a publicly accessible server.

---

# 🌐 CORS Configuration

Because the React application and n8n run on different ports:

```text
React → localhost:5173
n8n   → localhost:5678
```

the browser treats them as different origins.

For local development, n8n needs to allow requests from the React application.

Example:

```text
http://localhost:5173
```

If CORS errors occur, make sure the n8n CORS configuration allows the React application's origin.

---

# 🧪 Testing

## Test the React Application

Start React:

```bash
npm run dev
```

Open:

```text
http://localhost:5173
```

Enter a question such as:

```text
What is React?
```

Click:

```text
Send
```

The question should be sent to n8n and an AI response should appear in the chat.

---

# 🧪 Testing the n8n Workflow

For testing inside n8n, the test webhook URL may be used:

```text
http://localhost:5678/webhook-test/chat
```

However, the test webhook requires the workflow to be executed from the n8n editor.

For normal usage, use the production webhook:

```text
http://localhost:5678/webhook/chat
```

and **publish the workflow**.

---

# 📌 Development Workflow

During development:

```text
1. Start n8n
2. Start React
3. Publish n8n workflow
4. Open React application
5. Send a message
6. Check the n8n execution
7. Check the browser console if needed
```

---

# 🐛 Troubleshooting

## 1. Webhook 404 Error

If you receive:

```text
The requested webhook "chat" is not registered.
```

make sure:

* The webhook path is `chat`
* HTTP method is `POST`
* The workflow is published
* n8n is running
* You are using:

```text
http://localhost:5678/webhook/chat
```

---

## 2. CORS Error

If you see:

```text
Access to fetch at ... has been blocked by CORS policy
```

check the n8n CORS configuration.

Make sure:

```text
http://localhost:5173
```

is allowed.

Restart n8n after changing environment variables.

---

## 3. `Unexpected end of JSON input`

If React shows:

```text
SyntaxError: Unexpected end of JSON input
```

the server returned an empty or non-JSON response.

Check the `Respond to Webhook` node and make sure it returns valid JSON.

Example:

```json
{
  "reply": "Hello!"
}
```

---

## 4. `data.reply` is undefined

Check the response returned by n8n:

```javascript
console.log(data);
```

The response should contain:

```json
{
  "reply": "AI response here"
}
```

Then use:

```javascript
data.reply
```

---

# 📈 Future Improvements

The project can be extended with:

* 🧠 Conversation memory
* 💾 Persistent chat history
* 👤 User authentication
* 🔐 Secure API handling
* ⏳ Typing/loading indicator
* ✨ Markdown AI responses
* 📋 Copy response button
* 👍 Like/dislike responses
* 🗑️ Clear conversation
* 🌙 Dark mode
* 📱 Improved mobile UI
* ⚡ Streaming AI responses
* 🗂️ Multiple conversations
* 🔍 Chat search
* 🗃️ Database integration
* 🚀 Production deployment
* 📊 Analytics
* 🛡️ Rate limiting

---

# 🚀 Production Architecture

A future production version can use:

```text
┌──────────────────┐
│                  │
│   React / Vite   │
│                  │
│     Vercel       │
│                  │
└────────┬─────────┘
         │
         │ HTTPS
         ▼
┌──────────────────┐
│                  │
│   n8n Webhook    │
│                  │
│ Cloud / Server   │
│                  │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│                  │
│  Google Gemini   │
│                  │
└──────────────────┘
```

This allows users to access the chatbot from anywhere instead of relying on localhost.

---

# 📚 What I Learned

This project helped demonstrate:

* React state management
* React event handling
* REST API communication
* POST requests using `fetch`
* Webhook-based architecture
* n8n workflow automation
* AI model integration
* Google Gemini integration
* JSON request/response handling
* CORS configuration
* Frontend/backend communication
* Git and GitHub workflow

---

# 👨‍💻 Author

**Hassan Raza**

Full Stack Developer | MERN Stack | AI Automation

### Skills

* React.js
* JavaScript
* Node.js
* Express.js
* MongoDB
* n8n
* AI Automation
* REST APIs
* Git & GitHub

---

# ⭐ Contributing

Contributions, suggestions, and improvements are welcome.

To contribute:

```bash
git clone https://github.com/YOUR_USERNAME/ai-chatbot.git
```

Create a new branch:

```bash
git checkout -b feature/new-feature
```

Make your changes and commit:

```bash
git add .
git commit -m "Add new feature"
```

Push the branch:

```bash
git push origin feature/new-feature
```

Then create a Pull Request.

---

# 📄 License

This project is available for educational and personal use.

You can modify and extend it for your own projects.

---

## ⭐ If you find this project useful

Give the repository a ⭐ on GitHub!

````

```text
https://github.com/hassanraza-sudo/ai-chatbot.git
````


