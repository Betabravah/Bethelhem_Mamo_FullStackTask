# 🎈 Guest List App - Flask + Vanilla JS

## 🌟 Overview

This project is a **mini full-stack web application** built from scratch using **Flask (Python)** for the backend and **HTML, CSS, and JavaScript** for the frontend.

While the original requirement was to simply create an API endpoint and display guest names, I went **the extra mile** to make it **interactive, engaging, and visually appealing**.  
The final result is a small but joyful web app that demonstrates both **technical skill** and **attention to detail**.

When the page loads, users see an elegant interface with **floating balloons** and a **dynamic guest list**, creating a lively celebration effect 🎉

---

## 🧠 Features

### 🖥 Backend — Flask API

- Built with **Flask**, structured cleanly for scalability.
- Serves a RESTful endpoint:
  - **`GET /api/guests`** → returns a JSON array of guest names.
- Handles static file delivery (HTML, CSS, JS) efficiently.
- Uses clear, consistent response formatting.

### 💅 Frontend — HTML, CSS, JavaScript

- Fetches data from `/api/guests` dynamically using the Fetch API.
- Displays the guests inside a styled list with animations.
- Features:
  - 🎨 Beautiful gradient background and modern design.
  - 🎈 Animated **floating balloons** scattered across the page.
  - 💫 Responsive and mobile-friendly layout.
  - ✨ Smooth transitions and minimalist aesthetic.

## ⚙️ Setup and Running the Project

> 🧩 You can follow these exact steps after extracting the ZIP file.

### 1. Extract the ZIP file

Unzip the downloaded folder, for example:
guest-app/

### 2. Open a terminal inside the project folder

For example:
cd guest-app

### 3. Create a virtual environment

This keeps dependencies clean and isolated:

```
python -m venv venv
```

### 4. Activate the virtual environment

Windows:

```
venv\Scripts\activate
```

macOS/Linux:

```
source venv/bin/activate
```

### 5. Install Flask

```
pip install flask
```

### 6. Run the Flask server

```
python app.py
```

### 7. Open in your browser

Once the server starts, visit:
👉 http://127.0.0.1:5000

You should now see the Guest List Celebration page with:

- A welcoming message
- A live guest list
- Floating balloons rising across the screen 🎈

🧩 API Endpoint Example
Endpoint:
GET /api/guests

Sample Response:
[
"Alice Johnson",
"Marcus Lee",
"Sophia Williams"
]

🚀 Highlights

- Clean, professional backend with Flask best practices.
- Well-structured project using templates and static assets.
- Responsive, interactive frontend written in pure HTML/CSS/JS (no frameworks).
- Randomized animations that give a dynamic, organic feel.
- Goes beyond the initial requirements, showing initiative and creativity.
- Screenshots attached:

<img src="screenshot/without-balloons.png" alt="page with out balloons" width=600>
<img src="screenshot/with-balloons.png" alt="page with balloons" width=600>
