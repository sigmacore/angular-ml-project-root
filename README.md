# 📊 ML Forecast Dashboard

This project is a simple end-to-end Machine Learning demo including:

- FastAPI backend for ML prediction
- Angular frontend dashboard
- Local development setup

---

# 🚀 How to Run the Project

## 1️⃣ Start Backend (ML Predict API)

### Install dependencies

```bash
pip install fastapi uvicorn
```

### Navigate to backend folder

```bash
cd .\ml-backend
```

### Run the server

```bash
uvicorn main:app --reload
```

You should see something like this:

![Back](assets/ml.png)

The backend will run at:

http://127.0.0.1:8000

---

## 2️⃣ Start Frontend (Angular Demo)

### Navigate to frontend folder

```bash
cd .\angular-demo
```

### Start Angular development server

```bash
ng serve
```

You should see:

![Front](assets/front.png)

The frontend will run at:

http://localhost:4200/

---

# 🌐 Open the Application

Open your browser and go to:

http://localhost:4200/

Click **Predict**.

You should see the Forecast Dashboard result:

![Forecast Dashboard](assets/forecast.png)

---

# 🏗 Project Structure

```bash
project-root/
│
├── ml-backend/        # FastAPI backend
├── angular-demo/      # Angular frontend
├── assets/            # Screenshots
└── README.md
```

---

# 🛠 Tech Stack

- FastAPI
- Uvicorn
- Angular
- TypeScript
- Python

---

# 📌 Notes

- Make sure the backend is running before clicking **Predict**
- If you encounter CORS issues, enable CORS middleware in FastAPI
- Recommended: Python 3.9+ and Node 18+