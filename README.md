<div align="center">

# 🎓 AcadRoute

### Your Academic Life. One Organized Workspace.

A responsive academic workspace for verified institutional users. Create an account with an `@ac.bd` email, verify it, and manage personal study notes in the cloud.

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Firebase](https://img.shields.io/badge/Firebase-13-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)](https://firebase.google.com/)

**[🚀 Live Demo](https://acad-route.vercel.app/) · [📂 GitHub Repository](https://github.com/ElmanTouhid/AcadRoute)**

</div>

---

## 🌐 Live Application

**Live URL:** [https://acad-route.vercel.app/](https://acad-route.vercel.app/)

Visit the deployed application to explore AcadRoute.

## ✨ About AcadRoute

AcadRoute is a student-focused workspace built as a React Single Page Application. It combines academic email verification, protected routes, and cloud-backed note management in one straightforward interface.

The project was developed for the **MP5–MP6 Combined Mini Project**, demonstrating modern frontend development, reusable components, client-side routing, Firebase Authentication, Firestore CRUD operations, and database security rules.

## 🚀 Features

| Feature | What it does |
|---|---|
| 🔐 Academic registration | Accepts email addresses ending in `@ac.bd`, including institutional subdomains. |
| ✉️ Email verification | Sends a Firebase verification email and requires verification before access. |
| 🛡️ Protected workspace | Restricts Dashboard and Notes pages to verified academic users. |
| 📝 Create and read | Create notes and view saved notes in a responsive card layout. |
| ✏️ Update and delete | Edit or remove existing notes. |
| ☁️ Cloud persistence | Stores notes in Cloud Firestore and restores them after refresh. |
| 👤 Per-user ownership | Associates every note with its owner's Firebase UID. |
| 📱 Responsive UI | Adapts the workspace to desktop and mobile screens. |

## 🧰 Technology

**Frontend**
- React 19 and Vite
- React Router DOM
- Tailwind CSS 4
- Reusable Button, Input, and Textarea components

**Backend services**
- Firebase Authentication (Email/Password)
- Cloud Firestore
- Firebase Web SDK

## 📁 Project Structure

```text
AcadRoute/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── button.jsx
│   │   ├── input.jsx
│   │   ├── textarea.jsx
│   │   └── navbar.jsx
│   ├── lib/
│   │   └── utils.js
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Notes.jsx
│   │   └── NotFound.jsx
│   ├── firebase.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── vercel.json
└── README.md
```

## ⚡ Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/ElmanTouhid/AcadRoute.git
cd AcadRoute
```

### 2. Install packages

```bash
npm install
```

### 3. Configure Firebase

Create a Firebase project at [Firebase Console](https://console.firebase.google.com/), register a Web App, and copy its configuration values.

Create a local `.env` file in the project root using `.env.example` as the template:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_firebase_app_id
```

Replace each placeholder with the corresponding Firebase Web App value. Do not commit your real `.env` file.

### 4. Enable Firebase Authentication

In Firebase Console:

1. Open **Authentication → Sign-in method**.
2. Enable **Email/Password**.
3. Open **Settings → Authorized domains**.
4. Keep `localhost` authorized for local development. Add your Vercel production domain after deployment.

Registration and login validate the `@ac.bd` email domain in the application. Email verification is checked before the private workspace is shown.

### 5. Create the Firestore database

Create a Cloud Firestore database. AcadRoute uses one collection named `notes`.

Each document has this structure:

```text
notes/
  └── documentId/
      ├── title: string
      ├── content: string
      ├── userId: string
      └── createdAt: timestamp
```

### 6. Apply Firestore Security Rules

In **Firestore Database → Rules**, publish the following rules:

```javascript
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {

    function isVerifiedAcademic() {
      return request.auth != null
        && request.auth.token.email_verified == true
        && request.auth.token.email.matches(
          '^[^@]+@([A-Za-z0-9-]+\\.)*[aA][cC]\\.[bB][dD]$'
        );
    }

    match /notes/{noteId} {
      allow read: if isVerifiedAcademic()
        && resource.data.userId == request.auth.uid;

      allow create: if isVerifiedAcademic()
        && request.resource.data.keys().hasAll([
          'title', 'content', 'userId', 'createdAt'
        ])
        && request.resource.data.keys().hasOnly([
          'title', 'content', 'userId', 'createdAt'
        ])
        && request.resource.data.title is string
        && request.resource.data.content is string
        && request.resource.data.userId == request.auth.uid
        && request.resource.data.createdAt is timestamp
        && request.resource.data.createdAt == request.time;

      allow update: if isVerifiedAcademic()
        && resource.data.userId == request.auth.uid
        && request.resource.data.userId == request.auth.uid
        && request.resource.data.createdAt == resource.data.createdAt
        && request.resource.data.keys().hasOnly([
          'title', 'content', 'userId', 'createdAt'
        ])
        && request.resource.data.title is string
        && request.resource.data.content is string;

      allow delete: if isVerifiedAcademic()
        && resource.data.userId == request.auth.uid;
    }
  }
}
```

These rules enforce authentication, verified academic email, document ownership, and the required note fields. The application uses Firestore's `serverTimestamp()` when creating a note.

## 🌐 Deploy to Vercel

1. Push the repository to GitHub.
2. Sign in to [Vercel](https://vercel.com/) with GitHub.
3. Select **Add New → Project** and import `ElmanTouhid/AcadRoute`.
4. Keep the detected Vite framework preset.
5. Confirm the build command is `npm run build` and output directory is `dist`.
6. In **Environment Variables**, add all six variables from the Firebase configuration:
   - `VITE_FIREBASE_API_KEY`
   - `VITE_FIREBASE_AUTH_DOMAIN`
   - `VITE_FIREBASE_PROJECT_ID`
   - `VITE_FIREBASE_STORAGE_BUCKET`
   - `VITE_FIREBASE_MESSAGING_SENDER_ID`
   - `VITE_FIREBASE_APP_ID`
7. Deploy the project.
8. Copy the assigned Vercel domain and add it under Firebase Authentication's **Authorized domains**.
9. Redeploy if you change environment variables.

The included `vercel.json` rewrite sends SPA routes to the React entry point, so refreshing routes such as `/dashboard` and `/notes` works on Vercel.

## 🧪 Local Verification

The following workflows have been manually tested in the local development environment:

- [x] Academic email registration
- [x] Email verification
- [x] Login after verification
- [x] Dashboard and Notes route protection
- [x] Create, read, update, and delete notes
- [x] Notes persist after a browser refresh
- [x] Sign out and redirect from protected routes

The production application is deployed at [https://acad-route.vercel.app/](https://acad-route.vercel.app/). Re-test the listed workflows on the live deployment when making future releases.

## 🤖 AI Development Log

AI assistance was used as a development and learning aid for:
- Understanding React components, hooks, and routing.
- Building and refining reusable UI components.
- Integrating Firebase Authentication and email verification.
- Connecting Firestore for user-specific note CRUD.
- Writing and reviewing Firestore security rules.
- Troubleshooting and preparing project documentation.

Implementation decisions and the resulting workflows were reviewed and tested during development.

---

<div align="center">

**Built with 💙 by Elman Touhid**

*AcadRoute — Organize Your Academic Journey.*

[Open AcadRoute Live](https://acad-route.vercel.app/) · [View the repository on GitHub](https://github.com/ElmanTouhid/AcadRoute)

</div>
