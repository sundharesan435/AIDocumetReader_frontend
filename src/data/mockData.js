// src/data/mockData.js
// ---------------------------------------------
// Backend integrate pannama UI design panna dummy data.
// Backend integration pannumbodhu indha mock data remove pannitu
// axios/fetch API calls use pannunga.
// ---------------------------------------------

export const mockUser = {
  name: "Sundhar",
  email: "sundhar.dev@example.com",
};

export const mockDocuments = [
  {
    id: "doc_1",
    name: "Leave_Policy.pdf",
    pages: 18,
    sizeKB: 842,
    status: "ready",
    uploadedAt: "2026-07-06T10:20:00Z",
    summary:
      "Company leave policy, casual leave, sick leave, earned leave, holidays, and employee leave rules are explained.",
  },
  {
    id: "doc_2",
    name: "RAG_Architecture_Whitepaper.pdf",
    pages: 34,
    sizeKB: 2210,
    status: "ready",
    uploadedAt: "2026-07-05T15:45:00Z",
    summary:
      "Retrieval-Augmented Generation (RAG), embeddings, vector databases, chunking strategies, and retrieval pipeline explained in detail.",
  },
  {
    id: "doc_3",
    name: "Crypto_Banking_System.pdf",
    pages: 3,
    sizeKB: 410,
    status: "processing",
    uploadedAt: "2026-07-08T08:05:00Z",
    summary: "",
  },
  {
    id: "doc_4",
    name: "NodeJS_Guide.pdf",
    pages: 12,
    sizeKB: 560,
    status: "ready",
    uploadedAt: "2026-07-02T09:00:00Z",
    summary:
      "Node.js fundamentals, Event Loop, Streams, File System, Express basics, middleware, and asynchronous programming concepts.",
  },
];

export const mockHistory = [
  {
    id: "h1",
    documentName: "RAG_Architecture_Whitepaper.pdf",
    question: "Chunk overlap eppadi decide pannuvanga?",
    answer:
      "Chunk size depends on the document content. Commonly 800–1200 characters with 100–200 characters overlap is used to improve retrieval quality.",
    time: "2 hours ago",
  },
  {
    id: "h2",
    documentName: "Leave_Policy.pdf",
    question: "Casual Leave maximum ethana days?",
    answer:
      "Employees are eligible for 12 Casual Leaves per year. Manager approval is required before leave is granted.",
    time: "5 hours ago",
  },
  {
    id: "h3",
    documentName: "NodeJS_Guide.pdf",
    question: "Event Loop na enna?",
    answer:
      "The Event Loop allows Node.js to handle multiple asynchronous operations efficiently using a single thread without blocking execution.",
    time: "1 day ago",
  },
];