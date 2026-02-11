import React, { Component } from "react";
import "./DashboardAdmin.css";
import { HashRouter as Router, Route, Link } from "react-router-dom";
import { Switch } from "react-router";
import { Redirect } from "react-router-dom";

import Role from "../Role.jsx";
import NavBar from "../NavBar.jsx";
import RoleForm from "../RoleForm.jsx";
import Position from "../Position.jsx";
import Department from "../Department.jsx";
import AdminPortal from "./AdminPortal.jsx";
import AdminProjectBid from "./AdminProjectBid.jsx";
import NotFound404 from "../NotFound404.jsx";
import DailyTodo from "../DailyTodo.jsx";

import Logo from "../../img/logo.png";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUsersCog,
  faUsers,
  faChair,
  faBuilding,
  faDollarSign,
  faTasks,
  faCog,
  faHome
} from "@fortawesome/free-solid-svg-icons";

function RoleAdminF() {
  return <Role />;
}

function RoleFormF() {
  return <RoleForm />;
}

function PositionF() {
  return <Position />;
}

function DepartmentF() {
  return <Department />;
}

function AdminPortalF() {
  return <AdminPortal />;
}

function AdminProjectBidF() {
  return <AdminProjectBid />;
}

function DailyTodoF(props) {
  return <DailyTodo userId={props.data && props.data._id} />;
}

class DashboardAdmin extends Component {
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
    
    // Smooth transition
    const sidebar = document.getElementById("sidebar");
    const mainContent = document.querySelector(".dashboard-main");
    
    if (sidebar) {
      if (!checked) {
        sidebar.classList.add("sidebar-hidden");
        if (mainContent) mainContent.classList.add("expanded");
      } else {
        sidebar.classList.remove("sidebar-hidden");
        if (mainContent) mainContent.classList.remove("expanded");
      }
    }
  };

  render() {
    const { checked } = this.state;
    const { data, onLogout } = this.props;

    return (
      <Router>
        <div className="dashboard-wrapper">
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
          <div className="dashboard-main">
            {/* Sidebar */}
            <div id="sidebar" className="sidebar">
              <div className="sidebar-top-content">
                {/* Sidebar Logo */}
                <div className="sidebar-logo-container">
                  <img 
                    className="sidebar-logo" 
                    src={Logo} 
                    alt="TeamFlow Logo" 
                  />
                </div>
              </div>
              
              <h4 className="sidebar-title">
                <FontAwesomeIcon icon={faCog} className="sidebar-title-icon" />
                <span>Admin</span>
              </h4>
              
              <nav className="sidebar-nav">
                <ul className="sidebar-menu">
                  <li className="sidebar-menu-item">
                    <Link to="/admin/role" className="sidebar-link">
                      <FontAwesomeIcon icon={faHome} className="sidebar-icon" />
                      <span className="sidebar-link-text">Dashboard</span>
                    </Link>
                  </li>
                  <li className="sidebar-menu-item">
                    <Link to="/admin/role" className="sidebar-link">
                      <FontAwesomeIcon icon={faUsers} className="sidebar-icon" />
                      <span className="sidebar-link-text">Roles</span>
                    </Link>
                  </li>
                  <li className="sidebar-menu-item">
                    <Link to="/admin/position" className="sidebar-link">
                      <FontAwesomeIcon icon={faChair} className="sidebar-icon" />
                      <span className="sidebar-link-text">Positions</span>
                    </Link>
                  </li>
                  <li className="sidebar-menu-item">
                    <Link to="/admin/department" className="sidebar-link">
                      <FontAwesomeIcon 
                        icon={faBuilding} 
                        className="sidebar-icon" 
                      />
                      <span className="sidebar-link-text">Departments</span>
                    </Link>
                  </li>
                  <li className="sidebar-menu-item">
                    <Link to="/admin/project-bid" className="sidebar-link">
                      <FontAwesomeIcon 
                        icon={faDollarSign} 
                        className="sidebar-icon" 
                      />
                      <span className="sidebar-link-text">Project Bidding</span>
                    </Link>
                  </li>
                  <li className="sidebar-menu-item">
                    <Link to="/admin/portal-master" className="sidebar-link">
                      <FontAwesomeIcon icon={faTasks} className="sidebar-icon" />
                      <span className="sidebar-link-text">Portal Master</span>
                    </Link>
                  </li>
                  <li className="sidebar-menu-item">
                    <Link to="/admin/my-tasks" className="sidebar-link">
                      <FontAwesomeIcon icon={faUsersCog} className="sidebar-icon" />
                      <span className="sidebar-link-text">My Tasks</span>
                    </Link>
                  </li>
                </ul>
              </nav>
            </div>

            {/* Main Content */}
            <div id="main-content" className={`main-content ${!checked ? 'main-content expanded' : ''}`}>
              <div className="sidebar-top-content" />
              
              <Switch>
                <Route exact path="/admin/role" component={RoleAdminF} />
                <Route path="/admin/position" exact component={PositionF} />
                <Route path="/admin/department" exact component={DepartmentF} />
                <Route path="/admin/portal-master" exact component={AdminPortalF} />
                <Route path="/admin/project-bid" exact component={AdminProjectBidF} />
                <Route
                  path="/admin/my-tasks"
                  exact
                  render={(props) => (
                    <DailyTodo userId={data && data._id} />
                  )}
                />
                <Route
                  exact
                  path="/admin"
                  render={() => <Redirect to="/admin/role" />}
                />
                <Route render={() => <Redirect to="/admin/role" />} />
              </Switch>
            </div>
          </div>
        </div>
      </Router>
    );
  }
}

export default DashboardAdmin;

