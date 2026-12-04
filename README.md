# ❤️PDF – File to PDF Converter

A web-based file conversion application that allows users to convert supported documents and images into PDF format through a simple and responsive interface.

## Features

- Convert supported office documents into PDF.
- Convert images into PDF.
- Drag-and-drop file upload.
- File validation and upload size restrictions.
- Download converted PDF files.
- Responsive user interface.
- Dark mode.
- API rate limiting.

## Technologies

### Frontend
- React
- JavaScript (JSX)
- Vite
- CSS
- Lucide React

### Backend
- Node.js
- Express.js
- Multer
- LibreOffice
- PDFKit
- Sharp
- File Type

## Project Structure

```text
heart-pdf/
├── public/
├── src/
│   ├── components/
│   ├── services/
│   ├── styles/
│   ├── App.jsx
│   └── main.jsx
├── server/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── services/
│   └── server.js
├── package.json
└── README.md
```

## Installation

### Requirements

- Node.js
- npm
- LibreOffice

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd heart-pdf
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Install backend dependencies

```bash
cd server
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the `server/` directory:

```env
PORT=5000
```

### 5. Start the backend

```bash
cd server
npm run dev
```

### 6. Start the frontend

Open another terminal:

```bash
cd heart-pdf
npm run dev
```

Open the local URL displayed by Vite, usually:

```text
http://localhost:5173
```

## API

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API welcome message |
| GET | `/api/health` | Server health check |
| POST | `/api/convert` | Convert an uploaded file to PDF |

## Security and Validation

- Maximum upload size: 25 MB.
- Supported file extensions are checked.
- Uploaded file content is validated.
- Conversion requests are rate-limited.
- Temporary files are cleaned up after conversion.

## Status

Currently under development.

---

Developed by **Aouatef Taouali**.