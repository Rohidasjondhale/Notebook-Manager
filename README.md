# NoteBook — Smart Notes Management System

A beginner-friendly React + Context API notes app with a Portal modal and one AI feature (Gemini note summarizer).

## Features
- Add, edit and delete notes
- React Context API for shared notes state
- React Portal for the add/edit modal
- Search notes by title or description
- Choose a note-card color
- Save notes in browser LocalStorage
- Summarize a note using Gemini AI through a backend API
- Responsive dashboard layout

## Requirements
- Node.js 22 or later (recommended for the current Google Gen AI SDK)
- npm
- Gemini API key from Google AI Studio

## 1. Install frontend packages
Open a terminal in the project root:

```bash
npm install
```

## 2. Install backend packages
Open another terminal in VS Code:

```bash
cd server
npm install
```

## 3. Add your Gemini API key
1. Open `server/.env.example`.
2. Create a copy named `.env` in the same `server` folder.
3. Put your API key in it:

```env
GEMINI_API_KEY=your_actual_api_key
PORT=5000
```

Do not share your API key or commit the `.env` file to GitHub.

Get a key from https://aistudio.google.com/app/apikey. Model availability can depend on your account and API access.

## 4. Run the backend
In the terminal opened inside the `server` folder:

```bash
npm run dev
```

You should see: `NoteBook AI server running at http://localhost:5000`

## 5. Run the frontend
Open a second terminal at the project root (the folder containing the main package.json):

```bash
npm run dev
```

Open the Vite URL shown in the terminal, normally:

http://localhost:5173

Keep both terminals running while using the AI summarizer.

## Packages used

### Frontend
- `react` and `react-dom` — build the interface
- `vite` — development server and build tool
- `lucide-react` — icons

### Backend
- `express` — API server
- `cors` — allow the frontend to call the backend
- `dotenv` — read the API key from `.env`
- `@google/genai` — official Google Gemini JavaScript SDK

## Important implementation notes
- Notes are stored in LocalStorage, so they remain in the same browser after refresh. This starter project does not use a database or user accounts.
- The Gemini API key stays on the backend; it is not placed in React code.
- The AI feature needs internet access and a valid Gemini API key. Add at least 20 characters to a note before requesting a summary.
- If Gemini reports that the selected model is unavailable for your API account, change the `model` value in `server/server.js` to a model available in your Google AI Studio account.
