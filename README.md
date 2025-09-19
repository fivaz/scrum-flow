# Scrum-Flow

Scrum-Flow is a web application designed to improve Scrum project management within Jira.  
It provides advanced data analysis, predictive insights, and interactive dashboards to help Scrum teams evaluate estimation accuracy, track progress, and plan more effectively.

🔗 **Live Demo:** [scrum-flow.sfivaz.com/demo](https://scrum-flow.sfivaz.com/demo)  
📖 **Thesis Documentation:** [Link to Bachelor Thesis PDF](https://drive.google.com/file/d/1EY82UGGvyxoVaD3mCsQSy2KbAo3Hs4U1/view?usp=drive_link)


⚠️ **Note:** This repository contains the **frontend only**. The backend API is hosted in a separate repository: [Scrum-Flow Backend](https://github.com/fivaz/scrum-flow-backend).

---

## 🚀 Features
- **Seamless Jira Integration** – OAuth authentication with Atlassian for automatic and configuration-free data analysis.
- **Visual Analytics** – Interactive charts to illustrate estimation maturity and team progress over time.
- **Estimation Accuracy** – Metrics that highlight how precise sprint estimations were, supporting better retrospectives.
- **Sprint Prediction** – Machine Learning models to forecast required time for upcoming sprint tasks.
- **User-Friendly Interface** – Modern, responsive design built with Next.js and Tailwind CSS.

---

## 🛠️ Tech Stack
**Frontend:** Next.js, TypeScript, Tailwind CSS  
**Backend:** Python (ML & analytics), PostgreSQL  
**Integration:** Jira Software API (Atlassian OAuth)  
**Deployment:** Docker, AWS

---

## 📸 Screenshots
![Screenshot](/public/printscreen.png)

---

## 📦 Installation
1. **Clone the repository**
   ```bash
   git clone https://github.com/fivaz/scrum-flow.git
   cd scrum-flow
   ```

---

## 🔧 Environment Variables
Create a `.env` file in the project root and provide the following variables:

- NEXTAUTH_SECRET
  - What: Secret used by NextAuth.js to sign/encrypt session tokens and cookies.
  - How to set: It can be generated automatically by running: `npx auth`.
- NEXTAUTH_URL
  - What: The public URL of your Next.js app.
  - Local example: `http://localhost:3000`.
- AUTH_ATLASSIAN_ID and AUTH_ATLASSIAN_SECRET
  - What: OAuth 2.0 Client ID and Client Secret for Atlassian (Jira) integration.
  - How to get: Create an OAuth 2.0 integration in the Atlassian Developer Console and copy the Client ID and Client Secret.
- NEXT_PUBLIC_BACKEND_URL
  - What: Base URL of the Scrum-Flow backend API. This is exposed to the browser (NEXT_PUBLIC).
  - Local example: `http://localhost:8000`.

Example `.env` content:

```bash
# NextAuth
NEXTAUTH_SECRET="<generated-by-npx-auth>"  # You can run: npx auth
NEXTAUTH_URL="http://localhost:3000"       # Use your deployed URL in production

# Atlassian OAuth (Jira)
AUTH_ATLASSIAN_ID="<your-atlassian-oauth-client-id>"
AUTH_ATLASSIAN_SECRET="<your-atlassian-oauth-client-secret>"

# Backend API
NEXT_PUBLIC_BACKEND_URL="http://localhost:8000"  # Use your backend URL in production
```

Notes:
- In production, set NEXTAUTH_URL to your deployed frontend URL (e.g., https://scrum-flow.example.com).
- When creating the Atlassian OAuth app, ensure redirect/callback URLs in the Atlassian Developer Console is [origin]/api/auth/callback/atlassian in which ***origin*** match your NEXTAUTH_URL callbacks configured in this app.
