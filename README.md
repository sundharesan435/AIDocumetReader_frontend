# 🎨 AI PDF Intelligence Platform — Frontend (React + Vite + Tailwind)

Idhu **standalone UI** — unga request padi backend API-oda integrate pannala.
Ella data-um `src/data/mockData.js` la irundhu vandhu, dummy-a display aagudhu.

## 🖼️ Design Direction (Tamil-la summary)

- **Theme**: "Document Intelligence" — ink navy background + paper cream cards +
  highlighter amber accent. Idhu oru real PDF/document-oda feel-ah kudukum.
- **Signature element**: Card hover pannumbodhum, login page illustration-layum
  oru "highlighter sweep" animation irukum — adhu OCR/AI scanning-ah represent pannudhu.
- **Typography**: Headings-ku `Fraunces` (serif, characterful), body text-ku `Inter`,
  data/mono values-ku `IBM Plex Mono`.

## 📁 Structure

| File | Velai |
|---|---|
| `src/pages/Login.jsx` | Login page — split screen, left side brand illustration, right side form |
| `src/pages/Register.jsx` | Register page — same layout, name/email/password fields |
| `src/pages/Dashboard.jsx` | Main dashboard — sidebar + navbar + document grid + history + chat widget combine pannirukku |
| `src/components/AuthLayout.jsx` | Login/Register rendukum common shell (brand panel + form panel) |
| `src/components/Sidebar.jsx` | Left navigation (Documents / History / Settings / Logout) |
| `src/components/Navbar.jsx` | Top bar — search, "Upload PDF" button, user avatar |
| `src/components/DocumentCard.jsx` | Ovvoru PDF-ku oru card — status badge (Ready/Processing), summary preview, "Chat with this PDF" button |
| `src/components/DocumentList.jsx` | Document cards-ah grid-ah render pannum, empty state kuda handle pannum |
| `src/components/HistoryPanel.jsx` | Dashboard right side-la, recent chat Q&A history list |
| `src/components/UploadModal.jsx` | "Upload PDF" click pannina open aagura modal — pipeline stages (Parsing → OCR → Chunking → Embedding → Ready) visual-a simulate pannum |
| `src/components/ChatWidget.jsx` | **Bottom-right floating widget** — click pannina open aagum, document select/upload panni chat pannalam |
| `src/data/mockData.js` | Dummy documents + chat history — backend integrate pannum bodhu idha replace pannunga |

## 🧩 Dashboard UI Flow (unga request padi)

1. Login/Register → Dashboard-ku redirect aagum.
2. Dashboard-la document grid + recent activity history irukum.
3. Bottom-right corner-la floating **chat widget button** irukum.
4. Adha click pannina, panel open aagi:
   - Existing ready document select pannalam, **or**
   - New PDF upload pannalam
   - Appuram adhoda chat pannalam (mock AI response varum)

## 🔑 Setup

```bash
cd pdf-intelligence-frontend
npm install
npm run dev   # http://localhost:5173
```

## 🔌 Backend Integrate Panna Pinnadi (future step)

Ready aana bodhu:
1. `src/data/mockData.js` remove pannunga.
2. `axios` install panni, `.env` la `VITE_API_URL=http://localhost:5000/api` set pannunga.
3. Login/Register `handleSubmit` la real API calls add pannunga (`/api/auth/login`, `/api/auth/register`).
4. `Dashboard.jsx` la `useEffect` vachu `/api/pdf/documents` fetch pannunga.
5. `UploadModal.jsx` la real `FormData` + `/api/pdf/upload` POST call add pannunga.
6. `ChatWidget.jsx` la `/api/chat/:documentId` POST call add pannunga.
