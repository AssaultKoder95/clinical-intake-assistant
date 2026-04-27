# 🏥 Clinical Intake Assistant

A sophisticated AI-powered tool designed to streamline the clinical intake process. This application assists healthcare providers by conducting real-time patient interviews, tracking clinical state, and automatically generating professional medical documentation like SOAP notes and clinical summaries.

---

## ✨ Key Features

- **🤖 AI-Powered Interviewer**: Conducts intelligent, empathetic, and clinical-focused conversations with patients.
- **📊 Real-time State Tracking**: Dynamically updates patient information (symptoms, history, medications) during the conversation.
- **📝 Automated Documentation**:
  - **SOAP Notes**: Automatically generated Subjective, Objective, Assessment, and Plan notes.
  - **Clinical Summaries**: Concise summaries for quick reference.
- **⚡ Live Sidebar**: visualize the current clinical state and notes as the interview progresses.
- **🎨 Modern UI/UX**: clean, responsive interface built for clinical environments.

---

## 🛠 Tech Stack

### Frontend
- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **State Management**: Custom React Hooks
- **Styling**: Vanilla CSS with modern aesthetics

### Backend
- **Runtime**: Node.js
- **Framework**: [Express](https://expressjs.com/)
- **LLM Integration**: [OpenRouter SDK](https://openrouter.ai/) & [OpenAI](https://openai.com/)
- **Database/Cache**: [Upstash Redis](https://upstash.com/) for session state persistence
- **Environment**: Dotenv for secure configuration

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- An OpenRouter or OpenAI API Key
- An Upstash Redis account (URL and Token)

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd clinical-intake-assistant
   ```

2. **Setup the Backend:**
   ```bash
   cd server
   npm install
   ```
   Create a `.env` file in the `server` directory and add your credentials:
   ```env
   PORT=3000
   OPENAI_API_KEY=your_openrouter_api_key
   UPSTASH_REDIS_REST_URL=your_upstash_url
   UPSTASH_REDIS_REST_TOKEN=your_upstash_token
   ```

3. **Setup the Frontend:**
   ```bash
   cd ../frontend
   npm install
   ```

---

## 🏃 Running the Application

### 1. Start the Server
From the `server` directory:
```bash
npm run dev
```
The server will start on `http://localhost:3000` (or your configured PORT).

### 2. Start the Frontend
From the `frontend` directory:
```bash
npm run dev
```
The frontend will be available at `http://localhost:5173` (default Vite port).

> [!NOTE]
> The frontend is currently configured to connect to the backend at `http://localhost:3000`. If you change the backend port in the `.env` file, ensure you update the `API_URL` in `frontend/src/services/api.js`.

---

## 📂 Project Structure

```text
clinical-intake-assistant/
├── frontend/           # React + Vite application
│   ├── src/
│   │   ├── components/ # Reusable UI components
│   │   ├── hooks/      # Custom React hooks (useClinicalIntake)
│   │   └── App.jsx     # Main application shell
├── server/             # Node.js + Express backend
│   ├── src/
│   │   ├── routes/     # API endpoints
│   │   ├── controllers/ # Business logic
│   │   └── services/   # External integrations (LLM, Redis)
└── readme.md           # Project documentation
```

---

## 📜 License

This project is licensed under the ISC License.
