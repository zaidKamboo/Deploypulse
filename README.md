# DeployPulse 🚀
### Smart Cloud Deployment & Incident Management Platform

DeployPulse is a MERN stack-based deployment and incident management platform designed to simplify project tracking, deployment monitoring, incident management, and operational analytics through a centralized dashboard.

It provides a unified workspace where developers can manage projects, track deployments, monitor incidents, and analyze deployment performance.

---

## 📌 Problem Statement

Managing multiple projects, deployments, and operational incidents across different environments can become difficult without a centralized system.

DeployPulse addresses this problem by providing a single platform to:
- Organize and manage development projects.
- Track deployment activities and statuses.
- Monitor and manage incidents.
- Analyze deployment performance.
- Maintain an activity history of important operations.

## ✨ Key Features

### 1. Authentication & Account Management
- User registration and login.
- JWT-based authentication.
- Protected application routes.
- Persistent login sessions.
- Profile information management.
- Secure password hashing.

### 2. Dashboard
- Centralized operational overview.
- Deployment and incident statistics.
- Project activity overview.
- Quick access to important modules.

### 3. Project Management
- Create and manage projects.
- View project information.
- Track project-related activities.

### 4. Deployment Management
- Create and track deployments.
- Manage deployment statuses.
- Track deployment environments.
- View deployment history.

### 5. Incident Management
- Create and manage incidents.
- Track incident severity and statuses.
- Maintain incident records.

### 6. Analytics
- Deployment performance analytics.
- Deployment success trends.
- Incident severity distribution.
- Incident status analysis.
- Project performance overview.
- Recent deployment failures.

### 7. Activity Logs
- Track important application activities.
- Review historical operational events.

### 8. Account Settings
- View account information.
- Update profile name and email.
- View account role and security information.

---

## 🛠️ Technology Stack

### Frontend
- React.js 19
- Vite
- Tailwind CSS 4
- React Router DOM
- TanStack React Query
- Axios
- Recharts
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcryptjs

### Development Tools
- Visual Studio Code
- Git & GitHub
- Postman
- Code0 VS Code Extension

---

## 🏗️ Application Architecture

DeployPulse follows a client-server architecture.

                  USER
                    |
             React Frontend
                  (Vite)
                    |
              Axios Client
                    |
             Express REST API
                    |
          ---------------------
          |         |         |
       Routes   Middleware  Controllers
          |         |         |
          ---------------------
                    |
                 Mongoose
                    |
                 MongoDB

### Frontend Responsibilities
- User interface and navigation.
- Authentication state management.
- API communication.
- Data presentation and analytics.
- Form validation and user feedback.

### Backend Responsibilities
- REST API development.
- Authentication and authorization.
- Request validation.
- Business logic.
- Database operations.
- Error handling.

MongoDB stores application data, while Mongoose provides schema-based modeling and database interaction.

---

## 📂 Project Structure

DeployPulse/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── app.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── app/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   ├── layout/
│   │   │   ├── ui/
│   │   ├── context/
│   │   ├── features/
│   │   │   ├── account/
│   │   │   └── activity/
│   │   │   ├── analytics/
│   │   │   ├── auth/
│   │   │   ├── dashboard/
│   │   │   ├── deployments/
│   │   │   ├── incidents/
│   │   │   ├── projects/
│   │   ├── lib/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── utils/
│   │   └── main.jsx
│   └── package.json
├── docs/
│   └── screenshots/
└── README.md


---

## ⚙️ Installation & Setup

### Prerequisites
- Node.js
- npm
- MongoDB or MongoDB Atlas account
- Git

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd DeployPulse
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Add any additional environment variables required by your backend configuration.

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

The application should now be accessible at `http://localhost:5173`.

> Verify the commands against the actual scripts in both `package.json` files before publishing.

---

## 🧪 Testing & Debugging

| Module | Test Scenario |
|---|---|
| Authentication | Register, login and logout |
| Session Management | Refresh page and verify session restoration |
| Protected Routes | Access dashboard without authentication |
| Projects | Create and retrieve projects |
| Deployments | Create and update deployment records |
| Incidents | Create and update incidents |
| Analytics | Verify charts and statistical information |
| Activity Logs | Verify recorded application activities |
| Account | Update name and email |
| API Handling | Verify validation and error responses |

### Known Limitations
- DeployPulse focuses on deployment and incident management workflows; it does not currently execute actual cloud deployments.
- Live infrastructure monitoring and cloud-provider integrations are outside the current implementation scope.
- Password change functionality is not currently implemented.
- Email verification and password recovery may be added in future versions.

---

## 🤖 AI Development Experience – Code0

Code0 was used as an AI-assisted development tool during the development of DeployPulse.

Document 3–5 actual activities where Code0 assisted with the project. For each activity, include the prompt or task, what Code0 suggested, what you independently verified, and the final outcome.

### Development Activity 1 – Application Understanding
**Task:** Understand the existing application structure and responsibilities of different modules.

**Code0 Assistance:** Add the actual Code0 interaction and suggestions received.

**Independent Verification:** Review the frontend and backend files and verify the proposed architecture.

**Outcome:** Add the actual outcome.

### Development Activity 2 – React Component Development
**Task:** Develop or refine reusable frontend components.

**Code0 Assistance:** Add the actual component development or refactoring assistance received.

**Independent Verification:** Check component behavior, responsive layouts, and browser rendering.

**Outcome:** Add the actual outcome.

### Development Activity 3 – REST API Development
**Task:** Develop or improve backend API functionality.

**Code0 Assistance:** Add the actual API-related assistance received.

**Independent Verification:** Test API requests and responses using Postman and verify MongoDB operations.

**Outcome:** Add the actual outcome.

### Development Activity 4 – Debugging and Refactoring
**Task:** Identify and resolve application issues.

**Code0 Assistance:** Add the actual debugging suggestions received.

**Independent Verification:** Reproduce the issue, inspect the relevant code, and verify the fix.

**Outcome:** Add the actual outcome.

### Development Activity 5 – Testing and Validation
**Task:** Validate important application workflows.

**Code0 Assistance:** Add the actual testing or validation assistance received.

**Independent Verification:** Execute the workflows and verify expected results.

**Outcome:** Add the actual outcome.

> Replace these placeholders with real Code0 prompts, suggestions, verification steps, and outcomes. Do not claim Code0 performed tasks that it did not assist with.

---

## 📸 Screenshots & Demonstration

Add screenshots of the following application screens:
1. Login and Registration
2. Main Dashboard
3. Project Management
4. Deployment Management
5. Incident Management
6. Analytics Dashboard
7. Activity Logs
8. Account Settings

Suggested repository structure:

```text
docs/
└── screenshots/
    ├── login.png
    ├── dashboard.png
    ├── projects.png
    ├── deployments.png
    ├── incidents.png
    ├── analytics.png
    ├── activity-logs.png
    └── account.png
```

After adding screenshots, reference them using relative paths, for example:

```markdown
![DeployPulse Dashboard](docs/screenshots/dashboard.png)
```

### Demo Video
Add your demonstration video link here: `YOUR_DEMO_VIDEO_URL`

---

## 🔮 Future Improvements
- Integration with cloud providers such as AWS and DigitalOcean.
- Automated deployment execution.
- Real-time deployment monitoring.
- Email and in-app notifications.
- Advanced incident tracking.
- Role-based access control.
- Automated testing and CI/CD integration.

---

## 👨‍💻 Author

**Zaid Kamboo**  
MERN Stack Developer

GitHub: `YOUR_GITHUB_PROFILE_URL`

---

## 📄 License

This project is developed as part of a technical assessment for Frigga Cloud Labs.
