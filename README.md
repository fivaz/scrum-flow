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