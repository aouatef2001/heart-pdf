<div align="center">

# ❤️PDF

### Your files, converted in seconds.

A simple, modern and convenient way to convert documents and images into PDF files.

<br>

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-24-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-4-000000?logo=express&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)

<br>

**Simple. Fast. Convenient.**

</div>

---

## ✨ About

❤️PDF is a web-based file conversion application designed to make PDF conversion simple and accessible.

Upload a document or image, convert it into PDF format, and download your result through a clean and intuitive interface.

## 🚀 Features

- 📄 Convert documents into PDF.
- 🖼️ Convert images into PDF.
- 📤 Simple file upload interface.
- ⚡ Fast conversion processing.
- 🌙 Dark mode.
- 📱 Responsive user interface.
- 🔒 File type and size validation.
- 🛡️ Request rate limiting.
- 📥 Download converted PDF files.

## 📂 Supported Formats

| Category | Formats |
|---|---|
| Word | DOC, DOCX |
| Spreadsheets | XLS, XLSX, CSV |
| Presentations | PPT, PPTX |
| Text | TXT, RTF |
| OpenDocument | ODT, ODS, ODP |
| Web documents | HTML |
| Images | JPG, JPEG, PNG, WEBP, BMP, TIFF |

**Maximum file size:** 25 MB.

*Legacy document format compatibility depends on LibreOffice.*

## 🛠️ Built With

**Frontend**
- React
- JavaScript (ES6+)
- Vite
- HTML5 & CSS3
- Lucide React

**Backend**
- Node.js
- Express.js
- Multer
- LibreOffice
- PDFKit
- Sharp

**Tools**
- Git & GitHub
- Ubuntu
- VS Code

## ⚙️ Run Locally

### Prerequisites

- Node.js and npm
- Git
- LibreOffice

### 1. Clone the repository

```bash
git clone https://github.com/aouatef2001/heart-pdf.git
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

Create a `.env` file inside the `server` directory:

```env
PORT=5000
```

### 5. Start the backend

```bash
npm run dev
```

### 6. Start the frontend

Open a second terminal:

```bash
cd heart-pdf
npm run dev
```

Open `http://localhost:5173` in your browser.

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API welcome message |
| GET | `/api/health` | Server health check |
| POST | `/api/convert` | Upload and convert a file |

### Example request

```bash
curl -X POST http://localhost:5000/api/convert \
  -F "file=@document.docx" \
  --output converted.pdf
```

## 📁 Project Structure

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
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
```

## 🔐 Security

- File extension and content validation.
- 25 MB upload limit.
- Conversion request rate limiting.
- Temporary file cleanup.

## 📸 Screenshots

*Application screenshots coming soon.*

## 🗺️ Roadmap

- [ ] Deploy the application.
- [ ] Add more conversion formats.
- [ ] Improve conversion progress feedback.
- [ ] Optimize the mobile experience.

## 👩‍💻 Author

**Aouatef Taouali**

Full Stack Developer

[GitHub Profile](https://github.com/aouatef2001)

---

<div align="center">

Made with ❤️ by Aouatef

**❤️PDF — Making PDF conversion simpler.**

</div>
