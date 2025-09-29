# Terminal RHCSA Simulator

Terminal RHCSA Simulator adalah platform pembelajaran interaktif untuk mempersiapkan sertifikasi Red Hat Certified System Administrator (RHCSA). Platform ini menyediakan simulator terminal yang realistis dengan berbagai skenario latihan.

## 🚀 Fitur

- **Learning Mode**: Latihan bertahap dengan panduan dan hints
- **Test Mode**: Simulasi ujian dengan batas waktu dan penilaian
- **Multi-Terminal Support**: Simulasi environment dengan multiple servers
- **Interactive Scenarios**: Skenario berbasis pengalaman nyata
- **Progress Tracking**: Pemantauan perkembangan pembelajaran

## 🛠️ Tech Stack

### Frontend
- **React** dengan TypeScript
- **Tailwind CSS** untuk styling
- **React Router** untuk navigation
- **Lucide React** untuk icons
- **Vite** sebagai build tool

### Backend
- **Node.js** dengan Express.js
- **TypeScript** untuk type safety
- **MongoDB** untuk database
- **JWT** untuk authentication
- **Jest** untuk testing

## 📋 Prerequisites

Sebelum menjalankan aplikasi ini, pastikan Anda telah menginstall:

- Node.js (v16 atau lebih baru)
- MongoDB
- npm atau yarn

## 🚀 Installation

### 1. Clone Repository
```bash
git clone https://github.com/username/terminal-rhcsa-simulator.git
cd terminal-rhcsa-simulator
```

### 2. Install Dependencies

#### Backend
```bash
cd backend
npm install
```

#### Frontend
```bash
cd ../frontend
npm install
```

### 3. Environment Setup

#### Backend (.env)
```env
MONGODB_URI=mongodb://localhost:27017/rhcsa-simulator
JWT_SECRET=your-super-secret-jwt-key
PORT=5000
NODE_ENV=development
```

#### Frontend (.env)
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

### 4. Run Application

#### Backend (Terminal 1)
```bash
cd backend
npm run dev
```

#### Frontend (Terminal 2)
```bash
cd frontend
npm run dev
```

Aplikasi akan berjalan di:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm test
```

### Frontend Tests
```bash
cd frontend
npm test
```

## 📁 Project Structure

```
terminal-rhcsa-simulator/
├── backend/                 # Backend API server
│   ├── src/
│   │   ├── controllers/     # Route controllers
│   │   ├── middleware/      # Custom middleware
│   │   ├── models/          # Database models
│   │   ├── routes/          # API routes
│   │   └── services/        # Business logic
│   ├── tests/               # Test files
│   └── package.json
├── frontend/                # React frontend
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── services/        # API services
│   │   └── styles/          # Custom styles
│   ├── public/
│   └── package.json
├── .gitignore              # Git ignore rules
├── LICENSE                 # MIT License
└── README.md              # This file
```

## 🎯 Usage

1. **Buka** http://localhost:3000 di browser
2. **Pilih mode** Learning atau Test
3. **Ikuti instruksi** di terminal simulator
4. **Pelajari** dari feedback dan hints yang diberikan
5. **Track progress** melalui dashboard admin

## 🤝 Contributing

Kontribusi selalu welcome! Silakan:

1. Fork repository
2. Buat feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

## 📝 License

Project ini menggunakan license MIT - lihat file [LICENSE](LICENSE) untuk detail.

## 🙏 Acknowledgments

- Terima kasih kepada komunitas open source
- Red Hat untuk standar RHCSA
- Kontributor yang telah membantu development

## 📞 Contact

Jika ada pertanyaan atau masukan, silakan buat issue di repository ini.

---

**Happy Learning! 🎓**
