import React, { Component } from "react";
import "./DashboardEmployee.css";
import { HashRouter as Router, Route, Link } from "react-router-dom";
import { Switch } from "react-router";
import { Redirect } from "react-router-dom";
import NavBar from "../NavBar.jsx";
import PersonalInfo from "./PersonalInfo.jsx";
import Education from "./Education.jsx";
import FamilyInfo from "./FamilyInfo.jsx";
import WorkExperience from "./WorkExperience.jsx";
import LeaveApplicationEmp from "./LeaveApplicationEmp.jsx";
import NotFound404 from "../NotFound404.jsx";
import DailyTodo from "../DailyTodo.jsx";
import Logo from "../../img/logo.png";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faUniversity,
  faBriefcase,
  faMale,
  faFileAlt,
  faHome,
  faUserCircle
} from "@fortawesome/free-solid-svg-icons";

class DashboardEmployee extends Component {
  state = {
    redirect: true,
    checked: true,
    sidebarCollapsed: false
  };

  handleChange = (checked) => {
    this.setState({ 
      checked,
      sidebarCollapsed: !checked
    });
    
    const sidebar = document.getElementById("sidebar");
    const mainContent = document.querySelector(".emp-main-content");

    if (sidebar) {
      if (!checked) {
        sidebar.classList.add("emp-sidebar-hidden");
        if (mainContent) mainContent.classList.add("expanded");
      } else {
        sidebar.classList.remove("emp-sidebar-hidden");
        if (mainContent) mainContent.classList.remove("expanded");
      }
    }
  };

  render() {
    const { checked } = this.state;
    const { data, onLogout } = this.props;
    const userId = data && data._id;

    return (
      <div className="emp-dashboard-wrapper">
        {/* Header */}
        <div id="outer-nav">
          <NavBar 
            loginInfo={data} 
            checked={checked} 
            handleChange={this.handleChange} 
            onLogout={onLogout}
          />
        </div>

        {/* Main Content Area */}
        <div className="emp-main">
          {/* Sidebar */}
          <div id="sidebar" className="emp-sidebar">
            <div className="emp-sidebar-header">
              <h4 className="emp-sidebar-title">
                <FontAwesomeIcon icon={faUserCircle} className="emp-sidebar-title-icon" />
                <span>Employee</span>
              </h4>
            </div>
            
            <nav className="emp-sidebar-nav">
              <ul className="emp-sidebar-menu">
                <li className="emp-sidebar-menu-item">
                  <Link 
                    to={`/employee/${userId}/personal-info`} 
                    className="emp-sidebar-link"
                  >
                    <FontAwesomeIcon icon={faHome} className="emp-sidebar-icon" />
                    <span className="emp-sidebar-link-text">Dashboard</span>
                  </Link>
                </li>
                  <li className="emp-sidebar-menu-item">
                    <Link 
                      to={`/employee/${userId}/personal-info`} 
                      className="emp-sidebar-link"
                    >
                      <FontAwesomeIcon icon={faUser} className="emp-sidebar-icon" />
                      <span className="emp-sidebar-link-text">Personal Info</span>
                    </Link>
                  </li>
                  <li className="emp-sidebar-menu-item">
                    <Link 
                      to={`/employee/${userId}/education`} 
                      className="emp-sidebar-link"
                    >
                      <FontAwesomeIcon icon={faUniversity} className="emp-sidebar-icon" />
                      <span className="emp-sidebar-link-text">Education</span>
                    </Link>
                  </li>
                  <li className="emp-sidebar-menu-item">
                    <Link 
                      to={`/employee/${userId}/family-info`} 
                      className="emp-sidebar-link"
                    >
                      <FontAwesomeIcon icon={faMale} className="emp-sidebar-icon" />
                      <span className="emp-sidebar-link-text">Dependents</span>
                    </Link>
                  </li>
                  <li className="emp-sidebar-menu-item">
                    <Link 
                      to={`/employee/${userId}/work-experience`} 
                      className="emp-sidebar-link"
                    >
                      <FontAwesomeIcon icon={faBriefcase} className="emp-sidebar-icon" />
                      <span className="emp-sidebar-link-text">Work Exp</span>
                    </Link>
                  </li>
                  <li className="emp-sidebar-menu-item">
                    <Link 
                      to={`/employee/${userId}/leave-application-emp`} 
                      className="emp-sidebar-link"
                    >
                      <FontAwesomeIcon icon={faFileAlt} className="emp-sidebar-icon" />
                      <span className="emp-sidebar-link-text">Leave Application</span>
                    </Link>
                  </li>
                  <li className="emp-sidebar-menu-item">
                    <Link 
                      to={`/employee/${userId}/my-tasks`} 
                      className="emp-sidebar-link"
                    >
                      <FontAwesomeIcon icon={faFileAlt} className="emp-sidebar-icon" />
                      <span className="emp-sidebar-link-text">My Tasks</span>
                    </Link>
                  </li>
                </ul>
              </nav>
            </div>

            {/* Main Content */}
            <div id="main-content" className={`emp-main-content ${!checked ? 'emp-main-content expanded' : ''}`}>
              <div className="emp-sidebar-top-content" />
              
              <Switch>
                <Route
                  exact
                  path="/employee/:id/personal-info"
                  render={(props) => (
                    <PersonalInfo data={data} back={false} />
                  )}
                />
                <Route
                  exact
                  path="/employee/:id/education"
                  render={(props) => (
                    <Education data={data} back={false} />
                  )}
                />
                <Route
                  exact
                  path="/employee/:id/family-info"
                  render={(props) => (
                    <FamilyInfo data={data} back={false} />
                  )}
                />
                <Route
                  exact
                  path="/employee/:id/work-experience"
                  render={(props) => (
                    <WorkExperience data={data} back={false} />
                  )}
                />
                <Route
                  exact
                  path="/employee/:id/leave-application-emp"
                  render={(props) => (
                    <LeaveApplicationEmp data={data} />
                  )}
                />
                <Route
                  exact
                  path="/employee/:id/my-tasks"
                  render={(props) => (
                    <DailyTodo userId={userId} />
                  )}
                />
                <Route
                  exact
                  path="/employee"
                  render={() => (
                    <Redirect to={`/employee/${userId}/personal-info`} />
                  )}
                />
                <Route
                  render={() => (
                    <Redirect to={`/employee/${userId}/personal-info`} />
                  )}
                />
              </Switch>
            </div>
          </div>
        </div>
    );
  }
}

export default DashboardEmployee;

