# UIT2025-Competition-Dashboard
## 📂 Cấu trúc repo

```
dashboard/
│
├── backend/ # Server (Node.js + Express + MongoDB)
│ ├── models/ # Mongoose models
│ ├── routes/ # API routes
│ ├── server.js # Entry point backend
│ ├── package.json
│ └── .env # Config môi trường (MONGO_URI, JWT_SECRET, PORT)
│
├── frontend/ # Client (React)
│ ├── public/ # Static assets (user01.png, home01.png, ...)
│ ├── src/
│ │ ├── components/ # Header, Sidebar, ...
│ │ ├── pages/ # LoginPage, LeaderDashboard, NormalDashboard, InfoPage...
│ │ ├── styles/ # CSS file
│ │ ├── App.js # Định nghĩa router chính
│ │ └── index.js # React entry
│ ├── package.json
│
|
└── README.md
```

## Cách chạy backend
Vô trong backend tạo file `.emv` nội dung:

```
PORT=4000

MONGO_URI=mongodb+srv://UIT-Competition:UIT-competition%402025@khoihai.zjj2kmi.mongodb.net/uit-dashboard?retryWrites=true&w=majority&appName=KhoiHai

JWT_SECRET=KhoiHai2005
```
Chạy `npm run dev`

## Cách chạy frontend
Vô trong frontend chạy `npm start`

Đăng nhập thì có hai tài khoản:
- Chính phủ(Đặt là Leader): CCCD-123 Password-123
- Người dân(Đặt là Normal): CCCD-1234 Password-1234



