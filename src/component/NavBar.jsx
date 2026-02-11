import React, { Component } from "react";
import "./NavBar.css";
import { Navbar, Nav } from "react-bootstrap";
import Logo from "../img/logo.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";

class NavBar extends Component {
  render() {
    return (
      <Navbar className="main-nav" expand="lg" fixed="top">
        <div className="brand-toggle-wrapper">
          <Navbar.Brand className="nav-logo-anchor">
            <div className="nav-logo-container">
              <img 
                className="nav-logo" 
                src={Logo} 
                alt="TeamFlow Logo" 
              />
            </div>
          </Navbar.Brand>
          
          <button
            className="sidebar-toggle-btn"
            onClick={() => this.props.handleChange(!this.props.checked)}
            aria-label="Toggle Sidebar"
          >
            <FontAwesomeIcon icon={faBars} />
          </button>
        </div>
        
        <Navbar.Toggle 
          aria-controls="basic-navbar-nav" 
          className="navbar-toggle"
        >
          <span className="navbar-toggle-icon"></span>
        </Navbar.Toggle>
        
        <Navbar.Collapse id="nav-collapse" className="nav-collapse">
          <Nav className="nav-menu ml-auto">
            <div className="nav-user-info">
              <span className="nav-username">
                {this.props.loginInfo["Name"]}
              </span>
            </div>
            
            <a 
              onClick={this.props.onClick} 
              className="nav-link"
              role="button"
              tabIndex={0}
            >
              {/* User profile or other content */}
            </a>
            
            <a 
              onClick={this.props.onLogout} 
              className="nav-link logout"
              role="button"
              tabIndex={0}
            >
              Log Out
            </a>
          </Nav>
        </Navbar.Collapse>
      </Navbar>
    );
  }
}

export default NavBar;

