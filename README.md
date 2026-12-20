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

```text
                 USER
                   |
            React Frontend
                 (Vite)
                   |
              Axios Client
                   |
             Express REST API
                   |
       ---------------------------
       |           |             |
     Routes    Middleware   Controllers
       |           |             |
       ---------------------------
                   |
                Mongoose
                   |
                MongoDB
```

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

```text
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
│   │   │   └── ui/
│   │   ├── context/
│   │   ├── features/
│   │   │   ├── account/
│   │   │   ├── activity/
│   │   │   ├── analytics/
│   │   │   ├── auth/
│   │   │   ├── dashboard/
│   │   │   ├── deployments/
│   │   │   ├── incidents/
│   │   │   └── projects/
│   │   ├── lib/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── utils/
│   │   └── main.jsx
│   └── package.json
├── docs/
│   ├── activities.png
│   ├── analytics.png
│   ├── dashboard.png
│   ├── deployments.png
│   ├── incidents.png
│   ├── login.png
│   ├── projects.png
│   ├── register.png
│   └── settings.png
└── README.md
```

---

## ⚙️ Installation & Setup

### Prerequisites
- Node.js
- npm
- MongoDB or MongoDB Atlas account
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/zaidKamboo/Deploypulse.git
cd Deploypulse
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
CLIENT_URL = your_frontend_url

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

The following activities should describe actual Code0 interactions. Keep the assistance details aligned with the prompts and suggestions you genuinely received from the extension.

### Development Activity 1 – Application Understanding

**Task:** Understand the existing application structure and responsibilities of different modules.

**Code0 Assistance:** Used Code0 to understand the application structure, review module responsibilities, and identify how the frontend, backend, API routes, controllers, and database models interact.

**Independent Verification:** Reviewed the frontend and backend files and verified the proposed architecture against the actual project implementation.

**Outcome:** Gained a clearer understanding of the MERN application architecture, module responsibilities, API communication, and data flow. This helped maintain consistency while implementing and refining application features.

### Development Activity 2 – React Component Development

**Task:** Develop or refine reusable frontend components.

**Code0 Assistance:** Used Code0 for suggestions related to React component structure, UI improvements, reusable components, and responsive layout refinements.

**Independent Verification:** Checked component behavior, responsive layouts, form interactions, and browser rendering across different screen sizes.

**Outcome:** Improved the frontend structure and user interface consistency. Refined dashboard components, analytics cards, account forms, navigation, and other UI elements to provide a more organized and responsive user experience.

### Development Activity 3 – REST API Development

**Task:** Develop or improve backend API functionality.

**Code0 Assistance:** Used Code0 to review REST API implementation, understand request-response handling, and identify possible improvements in validation, error handling, and backend code organization.

**Independent Verification:** Tested API requests and responses using Postman and verified MongoDB operations and the returned data.

**Outcome:** Improved understanding and implementation of backend API workflows, including authentication, profile management, project management, deployments, and incident-related operations. Verified API responses and database interactions during development.

### Development Activity 4 – Debugging and Refactoring

**Task:** Identify and resolve application issues.

**Code0 Assistance:** Used Code0 to analyze debugging scenarios, identify potential causes of frontend and backend issues, and review possible fixes and code improvements.

**Independent Verification:** Reproduced issues, inspected the relevant code, applied fixes, and verified the behavior in the browser and through API requests.

**Outcome:** Resolved identified UI and application logic issues, improved component behavior, and refined parts of the codebase. Also addressed analytics data presentation and frontend integration issues to improve overall application reliability.

### Development Activity 5 – Testing and Validation

**Task:** Validate important application workflows.

**Code0 Assistance:** Used Code0 for suggestions on important test scenarios, edge cases, validation checks, and expected application behavior.

**Independent Verification:** Executed important workflows, checked API responses, verified database operations, and reviewed the application's behavior under valid and invalid inputs.

**Outcome:** Validated the major application workflows, including user authentication, protected routes, profile updates, project-related operations, deployment and incident management, and analytics data display. Identified areas requiring further improvement and documented known limitations.

---

## 📸 Screenshots & Demonstration

The following screenshots show the main screens and workflows available in DeployPulse.

### 1. Authentication

**Login Page**

![DeployPulse Login](docs/login.png)

**Registration Page**

![DeployPulse Registration](docs/register.png)

### 2. Dashboard

![DeployPulse Dashboard](docs/dashboard.png)

### 3. Project Management

![DeployPulse Projects](docs/projects.png)

### 4. Deployment Management

![DeployPulse Deployments](docs/deployments.png)

### 5. Incident Management

![DeployPulse Incidents](docs/incidents.png)

### 6. Analytics Dashboard

![DeployPulse Analytics](docs/analytics.png)

### 7. Activity Logs

![DeployPulse Activity Logs](docs/activities.png)

### 8. Account Settings

![DeployPulse Account Settings](docs/settings.png)

### Demo Video

Add your demonstration video link here: `https://drive.google.com/file/d/1Qb-ixZmPLElIuKPprcWhep2w1ATNxvgk/view?usp=drive_link`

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

GitHub: `https://github.com/zaidKamboo`

---

## 📄 License

This project is developed as part of a technical assessment for Frigga Cloud Labs.
