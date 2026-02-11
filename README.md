# Employee Management System - Frontend

A comprehensive, role-based Employee Management System built with React. This application provides distinct interfaces for Admins, HR Managers, and Employees to manage organizational data, attendance, leaves, and daily tasks efficiently.

## 🚀 Recent Updates & Improvements

Significant work has been done to modernize the user interface and improve user experience:

### 🎨 UI/UX Modernization
*   **Professional Aesthetic**: Transitioned to a modern color palette featuring a dark navy sidebar/navbar (`#404e67`) paired with a clean, light gray content background (`#f3f4f6`).
*   **Typography**: Integrated the **Inter** font family for better readability and a contemporary look.
*   **Smooth Transitions**: Implemented smooth slide-in/slide-out animations for sidebars across all dashboards (Admin, HR, Employee).
*   **Responsive Design**: Enhanced mobile and tablet responsiveness, ensuring the sidebar toggles correctly and content adjusts seamlessly.

### 🛠 Feature Enhancements
*   **"My Tasks" (Daily Todo)**:
    *   **Visual Overhaul**: Replaced the basic list with a card-based layout featuring priority indicators and completion status.
    *   **Progress Tracking**: Added a dynamic progress bar to visualize task completion.
    *   **Smart Alerts**: "Overdue" badges appear for incomplete tasks past their deadline.
    *   **Persistence**: Tasks are saved locally, ensuring they aren't lost on refresh.
*   **Employee Dashboard**:
    *   **Fixed Routing**: Resolved issues where random IDs caused broken pages or generic logo displays.
    *   **Data Safety**: Added robust handling for missing personal information to prevent application crashes.
    *   **Unified Look**: Aligned the Employee dashboard's sidebar and navigation style with the Admin and HR interfaces.
*   **Navigation**:
    *   **Brand Visibility**: Increased logo size and clarity; relocated the sidebar toggle for better accessibility.
    *   **Consolidated Header**: Unified the user profile and logout controls for a cleaner top bar.

---

## 🔑 Key Features

### 1. Admin Dashboard
*   **Organization Management**: Manage Company details, Departments, Roles, and Positions.
*   **User Management**: Create and manage Admin, HR, and Employee accounts.
*   **Compensation**: Manage Salary structures and payouts.
*   **Global View**: Access to all system data via sortable, filterable tables (Ag-Grid).

### 2. HR Dashboard
*   **Employee Onboarding**: Add new employees and manage their personal/professional details.
*   **Leave Management**: Review, approve, or reject leave applications.
*   **Attendance**: Monitor daily attendance records.

### 3. Employee Dashboard
*   **Personal Profile**: View and update personal information, education, and family details.
*   **Leave Application**: Apply for leaves and track application status.
*   **Daily Tasks**: A built-in To-Do list to manage daily work items with deadlines.

---

## 💻 Tech Stack

*   **Framework**: React (v16.8+)
*   **Routing**: React Router DOM
*   **Styling**: 
    *   Bootstrap 4 & React-Bootstrap
    *   Custom CSS with Flexbox/Grid
    *   FontAwesome Icons
*   **Data Grid**: Ag-Grid Community
*   **HTTP Client**: Axios
*   **State Management**: React Component State & Props

---

## ⚙️ Prerequisites

*   **Node.js**: Required (Recommended: v14.x or higher).
    *   *Note: This project uses `NODE_OPTIONS=--openssl-legacy-provider` to support newer Node versions.*
*   **Backend API**: This frontend requires a compatible backend server (Node.js/Express + MongoDB) running to fetch data.

---

## 🚀 Getting Started

### 1. Clone the Repository
```bash
git clone <repository-url>
cd employee-management-system-frontend-react-master
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment
Ensure you have a `.env` file (or use the existing one) pointing to your backend API:
```
REACT_APP_API_URL=http://localhost:4000
```

### 4. Run the Application
```bash
npm start
```
This will start the development server at `http://localhost:3000`.

---

## 📂 Project Structure

```
src/
├── component/
│   ├── admin/       # Admin specific components (Dashboard, Forms)
│   ├── hr/          # HR specific components
│   ├── employee/    # Employee specific components & Dashboard
│   ├── DailyTodo.jsx # Task management component
│   ├── NavBar.jsx   # Global Navigation Bar
│   ├── Login.jsx    # Authentication Page
│   └── ...          # Shared components (City, State, Country, etc.)
├── img/             # Static assets
└── App.js           # Main routing configuration
```

---

## 🤝 Contributing

1.  Fork the repository.
2.  Create a feature branch (`git checkout -b feature/NewFeature`).
3.  Commit your changes.
4.  Push to the branch.
5.  Open a Pull Request.
