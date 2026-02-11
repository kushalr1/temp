import React, { Component } from "react";
import "./App.css";

import Login from "./component/Login.jsx";
import DashboardAdmin from "./component/admin/DashboardAdmin.jsx";
import DashboardHR from "./component/hr/DashboardHR.jsx";
import DashboardEmployee from "./component/employee/DashboardEmployee.jsx";
import { Switch } from "react-router";

import {
  HashRouter as Router,
  Route,
  Redirect
} from "react-router-dom";

class App extends Component {
  state = {
    data: {},
    loading: false,
    pass: true,
    isLogin: false,
    globalTaskAlert: null,
    emailError: "",
    passwordError: "",
    authError: "",
  };
  componentDidMount() {
    this.setState({
      data: {
        _id: localStorage.getItem("_id") || "",
        Account: localStorage.getItem("Account") || "",
        Name: localStorage.getItem("Name") || ""
      },
      isLogin: localStorage.getItem("isLogin") == "true"

    });

    // start global task alert timer
    this.startTaskAlertTimer();

  }
  componentWillUnmount() {
    if (this.taskAlertInterval) {
      clearInterval(this.taskAlertInterval);
    }
  }
  startTaskAlertTimer() {
    // check immediately, then every minute
    this.checkOverdueTaskAlert();
    this.taskAlertInterval = setInterval(this.checkOverdueTaskAlert, 60 * 1000);
  }

  requestNotificationPermission = async () => {
    if (!("Notification" in window)) {
      console.log("[App] Browser does not support notifications");
      return false;
    }

    if (Notification.permission === "granted") {
      return true;
    }

    if (Notification.permission === "denied") {
      console.log("[App] Notification permission denied");
      return false;
    }

    try {
      const permission = await Notification.requestPermission();
      return permission === "granted";
    } catch (e) {
      console.log("[App] Failed to request notification permission", e);
      return false;
    }
  };

  sendBrowserNotification = (taskTitle, taskTime) => {
    if (!("Notification" in window) || Notification.permission !== "granted") {
      return;
    }

    try {
      const notification = new Notification("Task Overdue", {
        body: `Task: ${taskTitle}\nDeadline: ${taskTime || "N/A"}`,
        icon: "/favicon.ico",
        tag: `task-overdue-${Date.now()}`,
        requireInteraction: false,
      });

      // Auto-close after 5 seconds
      setTimeout(() => {
        notification.close();
      }, 5000);
    } catch (e) {
      console.log("[App] Failed to send browser notification", e);
    }
  };

  checkOverdueTaskAlert = () => {
    try {
      const userId = localStorage.getItem("_id") || "anonymous";
      if (!userId) return;
      const today = new Date().toISOString().slice(0, 10);
      const storageKey = `daily_tasks_${userId}_${today}`;
      const raw = localStorage.getItem(storageKey);
      if (!raw) return;

      const tasks = JSON.parse(raw);
      if (!Array.isArray(tasks)) return;

      const now = new Date();
      let updated = false;
      let overdueTask = null;

      const nextTasks = tasks.map(t => {
        const task = { ...t };
        // Normalize: ensure notificationSent exists (default false)
        if (task.notificationSent === undefined) {
          task.notificationSent = false;
        }
        if (
          !task.completed &&
          !task.alertShown &&
          task.time &&
          typeof task.time === "string"
        ) {
          const parts = task.time.split(":");
          if (parts.length === 2) {
            const h = parseInt(parts[0], 10);
            const m = parseInt(parts[1], 10);
            if (!isNaN(h) && !isNaN(m)) {
              const deadline = new Date();
              deadline.setHours(h, m, 0, 0);
              if (now > deadline && !overdueTask) {
                overdueTask = {
                  id: task.id,
                  title: task.title,
                  time: task.time,
                };
                task.alertShown = true;
                updated = true;

                // Send browser notification if not already sent
                if (!task.notificationSent && Notification.permission === "granted") {
                  this.sendBrowserNotification(task.title, task.time);
                  task.notificationSent = true;
                  updated = true;
                }
              }
            }
          }
        }
        return task;
      });

      if (updated) {
        localStorage.setItem(storageKey, JSON.stringify(nextTasks));
      }

      if (overdueTask && !this.state.globalTaskAlert) {
        this.setState({
          globalTaskAlert: {
            title: overdueTask.title,
            time: overdueTask.time,
            status: "Overdue",
          }
        });
      }
    } catch (e) {
      console.log("[App] checkOverdueTaskAlert failed", e);
    }
  };

  handleCloseGlobalTaskAlert = () => {
    this.setState({ globalTaskAlert: null });
  };
  render() {
    const hasToken = Boolean(localStorage.getItem("token"));
    return (
      // <div>{this.state.isLogin ? (
      //   <div>

      //   <DashboardAdmin data={this.state.data}/>
      //   </div>
      // ) : (
      // <Login
      //   onSubmit={this.handleSubmit}
      //   loading={this.state.loading}
      //   pass={this.state.pass}
      // />
      // )}</div>
      //  <DashboardAdmin data={this.state.data}/>
      //  <DashboardHR  data={this.state.data}/>
      //  <DashboardEmployee   data={this.state.data}/>
      //  <Temp />
      // <NotFound404/>
      <>
        {this.state.globalTaskAlert && (
          <div className="task-alert-toast">
            <div className="task-alert-title">
              Task Overdue: {this.state.globalTaskAlert.title}
            </div>
            <div className="task-alert-body">
              <div>Deadline: {this.state.globalTaskAlert.time || "N/A"}</div>
              <div>Status: {this.state.globalTaskAlert.status}</div>
            </div>
            <button
              type="button"
              className="task-alert-close-btn"
              onClick={this.handleCloseGlobalTaskAlert}
            >
              Close
            </button>
          </div>
        )}
        < Router >

          <Switch>
          <Route
            exact
            path="/login"
            render={props =>
              this.state.data["Account"] == 1 ? (
                // <Dashboard />
                <Redirect to="/admin/role" />
              ) : // <Login OnLogin={this.handleLogin}/>

                this.state.data["Account"] == 2 ? (
                  // <Dashboard />
                  <Redirect to="/hr" />
                ) : //
                  this.state.data["Account"] == 3 ? (
                    // <Dashboard />
                    <Redirect to="/employee" />
                  ) : (
                      <Login
                        onSubmit={this.handleSubmit}
                        loading={this.state.loading}
                        pass={this.state.pass}
                        emailError={this.state.emailError}
                        passwordError={this.state.passwordError}
                        authError={this.state.authError}
                        onFieldError={this.handleFieldError}
                      />
                    )
            }
          />
          <Route
            // exact
            path="/admin"
            render={props =>
              !hasToken ? (
                <Redirect to="/login" />
              ) : this.state.data["Account"] == 1 ? (
                <DashboardAdmin
                  data={this.state.data}
                  onLogout={this.handleLogout}
                />
              ) : (
                  <Redirect to="/login" />
                )
            }
          />
          <Route
            // exact
            path="/hr"
            render={props =>
              !hasToken ? (
                <Redirect to="/login" />
              ) : this.state.data["Account"] == 2 ? (
                <DashboardHR
                  data={this.state.data}
                  onLogout={this.handleLogout}
                />
              ) : (
                  <Redirect to="/login" />
                )
            }
          />
          <Route
            // exact
            path="/employee"
            render={props =>
              !hasToken ? (
                <Redirect to="/login" />
              ) : this.state.data["Account"] == 3 ? (
                <DashboardEmployee
                  data={this.state.data}
                  onLogout={this.handleLogout}
                />
              ) : (
                  <Redirect to="/login" />
                )
            }
          />
          {/* <Route path="/" render={() => <Redirect to="/login" />} />
          <Route
            render={() => (
              //  <h1>Not Found app.JS</h1>
              <Redirect to="/login" />
            )}
          /> */}
          <Redirect to="/login" />
          </Switch>
        </Router >
      </>
    );
  }
  handleFieldError = (field, error) => {
    if (field === "email") {
      this.setState({ emailError: error });
    } else if (field === "password") {
      this.setState({ passwordError: error });
    }
  };

  validateEmail = (email) => {
    if (!email || email.trim() === "") {
      return "Email is required";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return "Invalid email format";
    }
    if (!email.endsWith("@gmail.com")) {
      return "Email must end with @gmail.com";
    }
    return "";
  };

  validatePassword = (password) => {
    if (!password || password.trim() === "") {
      return "Password is required";
    }
    if (password.length < 4) {
      return "Password must be at least 4 characters";
    }
    return "";
  };

  handleSubmit = event => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const email = (formData.get("email") || event.target[0]?.value || "").trim();
    const password = (formData.get("password") || event.target[1]?.value || "").trim();

    // Clear previous errors
    this.setState({
      emailError: "",
      passwordError: "",
      authError: "",
    });

    // Validate email
    const emailError = this.validateEmail(email);
    if (emailError) {
      this.setState({ emailError, pass: false, loading: false });
      return;
    }

    // Validate password
    const passwordError = this.validatePassword(password);
    if (passwordError) {
      this.setState({ passwordError, pass: false, loading: false });
      return;
    }

    // If validation passes, attempt login
    this.setState({ loading: true, pass: true });
    this.login(email, password);
  };
  handleLogout = event => {
    console.log("logout");
    localStorage.clear();
    this.componentDidMount();
  };
  login = (email, password) => {
    const trimmedEmail = (email || "").trim().toLowerCase();
    const trimmedPassword = (password || "").trim();

    // At this point, email and password have already passed validation
    // So we can proceed with login for any valid Gmail + valid password

    // Determine role dynamically based on email content
    let account = 3; // Default: Employee
    let roleName = "Employee";

    if (trimmedEmail.includes("admin")) {
      account = 1;
      roleName = "Admin";
    } else if (trimmedEmail.includes("hr")) {
      account = 2;
      roleName = "HR";
    }

    // Generate user ID from email (use local part before @)
    const emailLocalPart = trimmedEmail.split("@")[0];
    const userId = `user-${emailLocalPart}-${Date.now()}`;
    
    // Generate display name from email (capitalize first letter of local part)
    const nameParts = emailLocalPart.split(/[._-]/);
    const displayName = nameParts
      .map(part => part.charAt(0).toUpperCase() + part.slice(1))
      .join(" ") + ` (${roleName})`;

    // Successful login
    console.log("[login] success: valid Gmail user", { email: trimmedEmail, account, roleName });
    localStorage.setItem("token", "demo-token");
    localStorage.setItem("isLogin", true);
    localStorage.setItem("Account", account);
    localStorage.setItem("_id", userId);
    localStorage.setItem("Name", displayName);

    this.setState({
      pass: true,
      loading: false,
      isLogin: true,
      authError: "",
      emailError: "",
      passwordError: "",
    });

    this.componentDidMount();

    // Navigate based on account type
    if (account === 1) {
      window.location.hash = "/admin/role";
    } else if (account === 2) {
      window.location.hash = "/hr/employee";
    } else if (account === 3) {
      window.location.hash = `/employee/${userId}/personal-info`;
    }
  };
}

export default App;
