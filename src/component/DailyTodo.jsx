import React, { Component } from "react";
import "./DailyTodo.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faTrash, faClock, faCheckCircle, faExclamationCircle, faBell } from "@fortawesome/free-solid-svg-icons";

class DailyTodo extends Component {
  state = {
    tasks: [],
    title: "",
    description: "",
    time: "",
    notificationPermission: "",
    permissionMessage: "",
  };

  componentDidMount() {
    this.loadTasks();
    this.updateStatuses();
    this.intervalId = setInterval(this.updateStatuses, 60 * 1000);

    if (typeof window !== "undefined" && "Notification" in window) {
      this.setState({
        notificationPermission: Notification.permission,
        permissionMessage:
          Notification.permission === "granted"
            ? "Notifications enabled"
            : "",
      });
    }
  }

  componentWillUnmount() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  getStorageKey = () => {
    const userId = this.props.userId || "anonymous";
    const today = new Date();
    const dateKey = today.toISOString().slice(0, 10); // YYYY-MM-DD
    return `daily_tasks_${userId}_${dateKey}`;
  };

  loadTasks = () => {
    try {
      const raw = localStorage.getItem(this.getStorageKey());
      if (!raw) {
        this.setState({ tasks: [] });
        return;
      }
      const tasks = JSON.parse(raw);
      const normalized = Array.isArray(tasks)
        ? tasks.map(t => ({
            ...t,
            // default alertShown to false for older data
            alertShown: t.alertShown === true,
            // default notificationSent to false for older data
            notificationSent: t.notificationSent === true,
          }))
        : [];
      this.setState({ tasks: normalized });
    } catch (e) {
      console.log("[DailyTodo] failed to load tasks", e);
      this.setState({ tasks: [] });
    }
  };

  saveTasks = tasks => {
    this.setState({ tasks }, () => {
      try {
        localStorage.setItem(this.getStorageKey(), JSON.stringify(this.state.tasks));
      } catch (e) {
        console.log("[DailyTodo] failed to save tasks", e);
      }
    });
  };

  handleChange = event => {
    const { name, value } = event.target;
    this.setState({ [name]: value });
  };

  handleAddTask = event => {
    event.preventDefault();
    const { title, description, time, tasks } = this.state;
    const trimmedTitle = (title || "").trim();
    if (!trimmedTitle) {
      return;
    }
    const newTask = {
      id: Date.now(),
      title: trimmedTitle,
      description: (description || "").trim(),
      time: time || "",
      completed: false,
      alertShown: false,
      notificationSent: false,
    };
    const next = [...tasks, newTask];
    this.saveTasks(next);
    this.setState({ title: "", description: "", time: "" });
  };

  handleEnableNotifications = async () => {
    if (!(typeof window !== "undefined" && "Notification" in window)) {
      this.setState({
        permissionMessage: "Browser doesn't support notifications"
      });
      return;
    }

    try {
      const permission = await Notification.requestPermission();
      this.setState({
        notificationPermission: permission,
        permissionMessage:
          permission === "granted"
            ? "Notifications enabled"
            : "Notifications disabled",
      });
      try {
        localStorage.setItem("taskNotificationPermission", permission);
      } catch (e) {
        console.log("[DailyTodo] failed to store notification permission", e);
      }
    } catch (e) {
      console.log("[DailyTodo] failed to request notification permission", e);
    }
  };

  handleToggleComplete = taskId => {
    const next = this.state.tasks.map(t =>
      t.id === taskId
        ? {
            ...t,
            completed: !t.completed,
            // once completed, never alert or notify
            alertShown: t.completed ? t.alertShown : true,
            notificationSent: t.completed ? t.notificationSent : true,
          }
        : t
    );
    this.saveTasks(next);
  };

  handleDeleteTask = taskId => {
    const next = this.state.tasks.filter(t => t.id !== taskId);
    this.saveTasks(next);
  };

  updateStatuses = () => {
    // This function is mainly used to force a re-render so status badges/alerts reflect current time.
    this.setState(state => ({ tasks: [...state.tasks] }));
  };

  getTaskStatus = task => {
    if (task.completed) return "Completed";
    if (!task.time) return "Pending";

    const now = new Date();
    const [h, m] = task.time.split(":");
    if (h == null || m == null) return "Pending";

    const deadline = new Date();
    deadline.setHours(parseInt(h, 10), parseInt(m, 10), 0, 0);

    if (now > deadline) return "Overdue";
    return "Pending";
  };

  render() {
    const {
      tasks,
      title,
      description,
      time,
      notificationPermission
    } = this.state;
    
    const today = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const todayStr = today.toLocaleDateString(undefined, options);
    
    const hasOverdue = tasks.some(
      t => !t.completed && this.getTaskStatus(t) === "Overdue"
    );

    const completedCount = tasks.filter(t => t.completed).length;
    const progress = tasks.length > 0 ? (completedCount / tasks.length) * 100 : 0;

    return (
      <div className="todo-wrapper">
        <div className="todo-header-section">
          <div className="todo-header-content">
            <h2 className="todo-page-title">My Tasks</h2>
            <p className="todo-date">{todayStr}</p>
          </div>
          
          {notificationPermission !== "granted" && typeof Notification !== "undefined" && (
            <button
              type="button"
              onClick={this.handleEnableNotifications}
              className="notification-btn"
            >
              <FontAwesomeIcon icon={faBell} className="notification-icon" />
              Enable Notifications
            </button>
          )}
        </div>

        {tasks.length > 0 && (
          <div className="progress-container">
            <div className="progress-info">
              <span>Progress</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="progress-bar-bg">
              <div 
                className="progress-bar-fill" 
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        )}

        {hasOverdue && (
          <div className="todo-alert">
            <FontAwesomeIcon icon={faExclamationCircle} />
            <span>You have overdue tasks. Please review them.</span>
          </div>
        )}

        <div className="todo-card-container">
          <div className="todo-card add-task-card">
            <h3 className="card-title">Add New Task</h3>
            <form className="todo-form" onSubmit={this.handleAddTask}>
              <div className="form-row">
                <div className="form-group flex-grow">
                  <input
                    type="text"
                    name="title"
                    className="todo-input"
                    placeholder="What needs to be done?"
                    value={title}
                    onChange={this.handleChange}
                    autoComplete="off"
                  />
                </div>
                <div className="form-group">
                  <div className="time-input-wrapper">
                    <FontAwesomeIcon icon={faClock} className="time-icon" />
                    <input
                      type="time"
                      name="time"
                      className="todo-input time-input"
                      value={time}
                      onChange={this.handleChange}
                    />
                  </div>
                </div>
              </div>
              
              <div className="form-group">
                <textarea
                  name="description"
                  className="todo-textarea"
                  placeholder="Add details (optional)"
                  value={description}
                  onChange={this.handleChange}
                  rows="2"
                />
              </div>
              
              <div className="form-actions">
                <button type="submit" className="add-task-btn" disabled={!title.trim()}>
                  <FontAwesomeIcon icon={faPlus} /> Add Task
                </button>
              </div>
            </form>
          </div>

          <div className="todo-card list-card">
            <h3 className="card-title">Today's Tasks</h3>
            {tasks.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon-container">
                  <FontAwesomeIcon icon={faCheckCircle} className="empty-icon" />
                </div>
                <p>No tasks yet. Add one above to get started!</p>
              </div>
            ) : (
              <ul className="todo-list">
                {tasks.map(task => {
                  const status = this.getTaskStatus(task);
                  const isOverdue = status === "Overdue";
                  
                  return (
                    <li key={task.id} className={`todo-item ${task.completed ? 'completed' : ''} ${isOverdue ? 'overdue' : ''}`}>
                      <label className="checkbox-container">
                        <input
                          type="checkbox"
                          checked={task.completed}
                          onChange={() => this.handleToggleComplete(task.id)}
                        />
                        <span className="checkmark"></span>
                      </label>
                      
                      <div className="todo-content">
                        <div className="todo-title-row">
                          <span className="todo-text">{task.title}</span>
                          {task.time && (
                            <span className={`todo-time-badge ${isOverdue ? 'overdue' : ''}`}>
                              <FontAwesomeIcon icon={faClock} className="badge-icon" />
                              {task.time}
                            </span>
                          )}
                        </div>
                        {task.description && (
                          <p className="todo-desc">{task.description}</p>
                        )}
                      </div>
                      
                      <button 
                        className="delete-btn"
                        onClick={() => this.handleDeleteTask(task.id)}
                        title="Delete task"
                      >
                        <FontAwesomeIcon icon={faTrash} />
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </div>
    );
  }
}

export default DailyTodo;
