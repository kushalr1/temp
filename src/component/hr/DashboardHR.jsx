import React, { Component } from "react";
import "./DashboardHR.css";
import { HashRouter as Router, Route, Link } from "react-router-dom";
import { Switch } from "react-router";
import { Redirect } from "react-router-dom";
import Role from "../Role.jsx";
import NavBar from "../NavBar.jsx";
import Position from "../Position.jsx";
import Department from "../Department.jsx";
import Country from "../Country.jsx";
import State from "../State.jsx";
import City from "../City.jsx";
import Company from "../Company.jsx";
import Employee from "../Employee.jsx";
import Salary from "../Salary.jsx";
import LeaveApplicationHR from "./LeaveApplicationHR.jsx";
import DailyTodo from "../DailyTodo.jsx";
import Logo from "../../img/logo.png";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUserTie,
  faUser,
  faRupeeSign,
  faFileAlt,
  faCity,
  faGlobeAmericas,
  faPlaceOfWorship,
  faArchway,
  faUsers,
  faChair,
  faBuilding,
  faHome,
  faCog
} from "@fortawesome/free-solid-svg-icons";

function RoleHRF() {
  return <Role />;
}

function PositionF() {
  return <Position />;
}

function DepartmentF() {
  return <Department />;
}

function CountryF() {
  return <Country />;
}

function StateF() {
  return <State />;
}

function CityF() {
  return <City />;
}

function CompanyF() {
  return <Company />;
}

function EmployeeF() {
  return <Employee />;
}

function SalaryF() {
  return <Salary />;
}

function LeaveApplicationHRF() {
  return <LeaveApplicationHR />;
}

function DailyTodoF(props) {
  return <DailyTodo userId={props.data && props.data._id} />;
}

class DashboardHR extends Component {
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
    const mainContent = document.querySelector(".hr-main-content");

    if (sidebar) {
      if (!checked) {
        sidebar.classList.add("hr-sidebar-hidden");
        if (mainContent) mainContent.classList.add("expanded");
      } else {
        sidebar.classList.remove("hr-sidebar-hidden");
        if (mainContent) mainContent.classList.remove("expanded");
      }
    }
  };

  render() {
    const { checked } = this.state;
    const { data, onLogout } = this.props;

    return (
      <Router>
        <div className="hr-dashboard-wrapper">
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
          <div className="hr-main">
            {/* Sidebar */}
            <div id="sidebar" className="hr-sidebar">
              <div className="hr-sidebar-header">
                <h4 className="hr-sidebar-title">
                  <FontAwesomeIcon icon={faCog} className="hr-sidebar-title-icon" />
                  <span>HR Portal</span>
                </h4>
              </div>
              
              <nav className="hr-sidebar-nav">
                <ul className="hr-sidebar-menu">
                  <li className="hr-sidebar-menu-item">
                    <Link to="/hr/employee" className="hr-sidebar-link">
                      <FontAwesomeIcon icon={faHome} className="hr-sidebar-icon" />
                      <span className="hr-sidebar-link-text">Dashboard</span>
                    </Link>
                  </li>
                  <li className="hr-sidebar-menu-item">
                    <Link to="/hr/employee" className="hr-sidebar-link">
                      <FontAwesomeIcon icon={faUser} className="hr-sidebar-icon" />
                      <span className="hr-sidebar-link-text">Users</span>
                    </Link>
                  </li>
                  <li className="hr-sidebar-menu-item">
                    <Link to="/hr/salary" className="hr-sidebar-link">
                      <FontAwesomeIcon icon={faRupeeSign} className="hr-sidebar-icon" />
                      <span className="hr-sidebar-link-text">Salary</span>
                    </Link>
                  </li>
                  <li className="hr-sidebar-menu-item">
                    <Link to="/hr/leave-application-hr" className="hr-sidebar-link">
                      <FontAwesomeIcon icon={faFileAlt} className="hr-sidebar-icon" />
                      <span className="hr-sidebar-link-text">Leave Application</span>
                    </Link>
                  </li>
                  <li className="hr-sidebar-menu-item">
                    <Link to="/hr/company" className="hr-sidebar-link">
                      <FontAwesomeIcon icon={faCity} className="hr-sidebar-icon" />
                      <span className="hr-sidebar-link-text">Company</span>
                    </Link>
                  </li>
                  <li className="hr-sidebar-menu-item">
                    <Link to="/hr/role" className="hr-sidebar-link">
                      <FontAwesomeIcon icon={faUsers} className="hr-sidebar-icon" />
                      <span className="hr-sidebar-link-text">Role</span>
                    </Link>
                  </li>
                  <li className="hr-sidebar-menu-item">
                    <Link to="/hr/position" className="hr-sidebar-link">
                      <FontAwesomeIcon icon={faChair} className="hr-sidebar-icon" />
                      <span className="hr-sidebar-link-text">Position</span>
                    </Link>
                  </li>
                  <li className="hr-sidebar-menu-item">
                    <Link to="/hr/department" className="hr-sidebar-link">
                      <FontAwesomeIcon icon={faBuilding} className="hr-sidebar-icon" />
                      <span className="hr-sidebar-link-text">Department</span>
                    </Link>
                  </li>
                  <li className="hr-sidebar-menu-item">
                    <Link to="/hr/country" className="hr-sidebar-link">
                      <FontAwesomeIcon icon={faGlobeAmericas} className="hr-sidebar-icon" />
                      <span className="hr-sidebar-link-text">Country</span>
                    </Link>
                  </li>
                  <li className="hr-sidebar-menu-item">
                    <Link to="/hr/state" className="hr-sidebar-link">
                      <FontAwesomeIcon icon={faPlaceOfWorship} className="hr-sidebar-icon" />
                      <span className="hr-sidebar-link-text">State</span>
                    </Link>
                  </li>
                  <li className="hr-sidebar-menu-item">
                    <Link to="/hr/city" className="hr-sidebar-link">
                      <FontAwesomeIcon icon={faArchway} className="hr-sidebar-icon" />
                      <span className="hr-sidebar-link-text">City</span>
                    </Link>
                  </li>
                  <li className="hr-sidebar-menu-item">
                    <Link to="/hr/my-tasks" className="hr-sidebar-link">
                      <FontAwesomeIcon icon={faFileAlt} className="hr-sidebar-icon" />
                      <span className="hr-sidebar-link-text">My Tasks</span>
                    </Link>
                  </li>
                </ul>
              </nav>
            </div>

            {/* Main Content */}
            <div id="main-content" className={`hr-main-content ${!checked ? 'hr-main-content expanded' : ''}`}>
              <div className="hr-sidebar-top-content" />
              
              <Switch>
                <Route path="/hr/employee" component={EmployeeF} />
                <Route path="/hr/salary" exact component={SalaryF} />
                <Route path="/hr/company" exact component={CompanyF} />
                <Route path="/hr/role" component={RoleHRF} />
                <Route path="/hr/position" exact component={PositionF} />
                <Route path="/hr/department" exact component={DepartmentF} />
                <Route path="/hr/country" exact component={CountryF} />
                <Route path="/hr/state" exact component={StateF} />
                <Route path="/hr/city" exact component={CityF} />
                <Route path="/hr/leave-application-hr" exact component={LeaveApplicationHRF} />
                <Route
                  path="/hr/my-tasks"
                  exact
                  render={(props) => (
                    <DailyTodo userId={data && data._id} />
                  )}
                />
                <Route
                  exact
                  path="/hr"
                  render={() => <Redirect to="/hr/employee" />}
                />
                <Route render={() => <Redirect to="/hr/employee" />} />
              </Switch>
            </div>
          </div>
        </div>
      </Router>
    );
  }
}

export default DashboardHR;

