# 💬 Chat Application

A modern WhatsApp-like chat application built using **Next.js** and **React**, featuring a clean UI, real-time-like interactions, and responsive design.

---

## 🚀 Live Demo

🔗 https://your-app.vercel.app
*(Replace with your actual Vercel link)*

---

## ✨ Features

* 💬 Real-time-like messaging UI
* 🧑‍🤝‍🧑 One-to-one & group chats
* 😊 Emoji reactions
* ✏️ Edit & delete messages
* 🔔 Unread message indicators
* 🔍 Search chats
* 🌙 Dark / Light mode
* 📱 Fully responsive (mobile + desktop)
* ⌨️ Typing indicator simulation

---

## 🛠️ Tech Stack

* **Frontend:** Next.js, React
* **Styling:** Inline CSS / Custom UI
* **Deployment:** Vercel

---

## 🔄 Data Flow Diagram

```mermaid
graph LR

    USER1[User A]
    USER2[User B]

    UI[Frontend]
    SERVER[Backend]
    SOCKET[WebSocket]
    DB[(Database)]

    USER1 -->|Send Message| UI
    UI -->|Emit Event| SOCKET

    SOCKET -->|Transmit| SERVER
    SERVER -->|Store Message| DB

    SERVER -->|Broadcast| SOCKET
    SOCKET --> UI
    UI -->|Display Message| USER2
```

## 📁 Project Structure

```
Chat_app/
├── client/        # Frontend (Next.js)
│   ├── app/
│   ├── ChatApp.js
│   └── package.json
├── server/        # Backend (optional / future use)
└── README.md
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/Chat-application.git
cd Chat_app/client
```

---

### 2️⃣ Install dependencies

```bash
npm install
```

---

### 3️⃣ Run the development server

```bash
npm run dev
```

---

### 4️⃣ Open in browser

```
http://localhost:3000
```

---

## 🌍 Deployment

This project is deployed on **Vercel**.

To deploy your own version:

1. Push code to GitHub
2. Import project in Vercel
3. Set **Root Directory = client**
4. Click **Deploy** 🚀

---

## 🧠 Future Improvements

* 🔥 Real-time messaging (Socket.io / Firebase)
* 🔐 User authentication (Google login)
* 📎 File & image sharing
* 🎤 Voice messages
* 📡 Online/offline status
* 🔔 Push notifications

---

## 📸 Screenshots

*(Add screenshots here for better presentation)*

---

## 💼 Author

**Arpan Biswas**

* 💻 B.Tech CSE (AI-ML) Student
* 🚀 Passionate about Web Development & AI

---

## ⭐ Support

If you like this project:

* ⭐ Star this repo
* 🍴 Fork it
* 🛠️ Contribute

---

## 📜 License

This project is open-source and available under the **MIT License**.
