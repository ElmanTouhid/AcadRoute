
<div align="center">

# 🎓 AcadRoute

### Your Academic Life. One Organized Workspace.

A modern academic workspace built with React, Firebase Authentication, and Cloud Firestore — designed to help students organize their academic activities and personal notes.

<br/>

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-Frontend-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-Backend-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)

<br/>

**[🌐 Live Demo](YOUR_DEPLOYED_URL) · [📂 Source Code](https://github.com/ElmanTouhid/AcadRoute)**

</div>

---

## ✨ Overview

AcadRoute is a student-focused academic workspace that provides a simple and organized environment for managing personal study notes.

Built as a React Single Page Application (SPA), the project combines a responsive interface with Firebase Authentication and Cloud Firestore to deliver a secure, persistent experience.

Whether you're recording important ideas, organizing study materials, or keeping track of academic information, AcadRoute brings everything together in one place.

## 🚀 Features

| Feature | Description |
|---|---|
| 🔐 Academic Authentication | Register and sign in using academic email addresses ending in `@ac.bd`. |
| ✉️ Email Verification | Verify your academic email before accessing the private workspace. |
| 🛡️ Protected Routes | Restrict dashboard and notes access to verified academic users. |
| 📝 Create Notes | Write and save personal notes with titles and content. |
| 📖 Read Notes | View your saved notes in an organized layout. |
| ✏️ Edit Notes | Update existing notes whenever needed. |
| 🗑️ Delete Notes | Remove notes you no longer need. |
| ☁️ Cloud Storage | Store notes in Cloud Firestore and retrieve them after refreshing. |
| 👤 Private Workspace | Each user can access only their own notes. |
| 📱 Responsive Design | A clean interface designed for desktop and mobile screens. |

## 🛠️ Technology Stack

### Frontend
- React
- Vite
- React Router DOM
- Tailwind CSS
- Reusable UI components

### Backend & Authentication
- Firebase Authentication
- Cloud Firestore
- Firebase Web SDK

### Development Tools
- Git
- GitHub
- npm
- VS Code

## 📂 Project Structure

```text
AcadRoute/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── button.jsx
│   │   ├── input.jsx
│   │   ├── textarea.jsx
│   │   └── navbar.jsx
│   │
│   ├── lib/
│   │   └── utils.js
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Notes.jsx
│   │   └── NotFound.jsx
│   │
│   ├── firebase.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── .env.example
├── .gitignore
├── index.html
├── package.json
└── README.md
```

## ⚙️ Installation & Setup

Follow these steps to run AcadRoute locally.

### 1. Clone the Repository

```bash
git clone https://github.com/ElmanTouhid/AcadRoute.git
```

### 2. Navigate to the Project

```bash
cd AcadRoute
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

Copy the structure from `.env.example`:

```bash
cp .env.example .env
```

Add your Firebase project configuration:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

Replace the placeholder values with your own Firebase Web App configuration.

**Important:** Never commit your actual `.env` file to GitHub.

### 5. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## 🔥 Firebase Configuration

AcadRoute uses Firebase for authentication and cloud data storage.

### Authentication Setup

1. Create a project in the [Firebase Console](https://console.firebase.google.com/).
2. Register a Web App.
3. Enable Email/Password authentication.
4. Configure authorized domains.
5. Add your Firebase configuration to `.env`.

**Academic Email Restriction**

Registration accepts academic email addresses ending in `@ac.bd`, including institutional subdomains.

Examples:

- `student@university.ac.bd`
- `student@iiuc.ac.bd`

Email verification is required before accessing the private workspace.

### Firestore Database

AcadRoute uses exactly one Firestore collection:

```text
notes/
   └── document_id/
       ├── title: string
       ├── content: string
       ├── userId: string
       └── createdAt: timestamp
```

Each note is associated with its owner's Firebase UID.

### Firestore Security Rules

The database applies security rules to ensure:

- Only authenticated users can access notes.
- Users must have verified academic email addresses.
- Users can read only their own notes.
- Users can create notes associated with their own UID.
- Users can update and delete only their own notes.
- Note fields and data types are validated.

The Firestore rules must be configured in the Firebase Console before using the application.

## 🧪 Testing

The following application workflows were tested locally:

- [x] Academic email registration
- [x] Email verification
- [x] User login
- [x] Protected dashboard access
- [x] Create notes
- [x] Read saved notes
- [x] Update notes
- [x] Delete notes
- [x] Notes persistence after refreshing
- [x] Sign out
- [x] Protected route redirection

## 🌍 Deployment

AcadRoute can be deployed using platforms such as Vercel.

General deployment steps:

1. Push the project to GitHub.
2. Import the repository into Vercel.
3. Configure all six Firebase environment variables in Vercel.
4. Deploy the application.
5. Add the deployed domain to Firebase Authentication's authorized domains.

Make sure the production environment variables are configured before deployment.

## 🤖 AI Development Log

AI assistance was used during development as a learning and productivity tool.

The development process included:

- Understanding React components, hooks, and application structure.
- Implementing reusable UI components and navigation.
- Integrating Firebase Authentication.
- Implementing academic email validation and email verification.
- Connecting Cloud Firestore for note management.
- Configuring database security rules.
- Debugging errors and testing application workflows.
- Preparing project documentation.

All major implementation steps were reviewed and tested locally during development.

## 🎯 Project Objective

The main objective of AcadRoute is to demonstrate practical knowledge of modern frontend development, React state management, client-side routing, authentication, cloud database integration, and secure user-specific data handling.

This project was developed as part of the **MP5–MP6 Combined Mini Project**.

---

<div align="center">

### Built with 💙 by Elman Touhid

**AcadRoute — Organize Your Academic Journey.**

[GitHub Repository](https://github.com/ElmanTouhid/AcadRoute)

</div>
