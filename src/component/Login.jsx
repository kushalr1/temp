import React, { Component } from "react";
import "./Login.css";
import Logo from "../img/logo.png";
import { css } from "@emotion/core";
// First way to import
import { ScaleLoader } from "react-spinners";

const override = css`
  display: block;
  margin: 0 auto;
  border-color: #667eea;
`;

class Login extends Component {
  state = {
    email: "",
    password: "",
    emailError: "",
    passwordError: "",
  };

  handleEmailChange = (e) => {
    const email = e.target.value;
    this.setState({ email });
    // Clear error when user starts typing
    if (this.state.emailError) {
      this.setState({ emailError: "" });
      this.props.onFieldError && this.props.onFieldError("email", "");
    }
  };

  handlePasswordChange = (e) => {
    const password = e.target.value;
    this.setState({ password });
    // Clear error when user starts typing
    if (this.state.passwordError) {
      this.setState({ passwordError: "" });
      this.props.onFieldError && this.props.onFieldError("password", "");
    }
  };

  componentDidUpdate(prevProps) {
    // Update local state when props change
    if (prevProps.emailError !== this.props.emailError) {
      this.setState({ emailError: this.props.emailError || "" });
    }
    if (prevProps.passwordError !== this.props.passwordError) {
      this.setState({ passwordError: this.props.passwordError || "" });
    }
  }

  render() {
    const { emailError, passwordError } = this.state;
    const authError = this.props.authError || "";
    const emailHasError = !!emailError;
    const passwordHasError = !!passwordError;

    return (
      <div className="login-page-wrapper">
        <div className="login-card">
          {/* Logo with fade-in animation */}
          <div className="login-logo-container">
            <img
              className="login-logo"
              src={Logo}
              alt="TeamFlow Logo"
            />
          </div>

          {/* Title */}
          <div className="login-title-container">
            <h1 className="login-title">Welcome Back</h1>
            <p className="login-subtitle">Sign in to continue to TeamFlow</p>
          </div>

          {/* Login Form */}
          <form className="login-form" action="" method="" onSubmit={this.props.onSubmit}>
            
            {/* Email Input */}
            <div className="form-group">
              <div className="input-wrapper">
                <input
                  className={`login-input ${emailHasError ? "input-error" : ""}`}
                  type="text"
                  placeholder="Email address"
                  name="email"
                  value={this.state.email}
                  onChange={this.handleEmailChange}
                  aria-label="Email address"
                />
              </div>
              {emailHasError && (
                <div className="field-error">{emailError}</div>
              )}
            </div>

            {/* Password Input */}
            <div className="form-group">
              <div className="input-wrapper">
                <input
                  className={`login-input ${passwordHasError ? "input-error" : ""}`}
                  type="password"
                  placeholder="Password"
                  name="password"
                  value={this.state.password}
                  onChange={this.handlePasswordChange}
                  aria-label="Password"
                />
              </div>
              {passwordHasError && (
                <div className="field-error">{passwordError}</div>
              )}
            </div>

            {/* Authentication Error */}
            {authError && (
              <div className="auth-error">{authError}</div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="login-submit-btn"
              disabled={this.props.loading}
            >
              {this.props.loading ? "Signing in..." : "Sign in"}
            </button>

            {/* Loading Spinner */}
            <div className="login-loading">
              <ScaleLoader
                css={override}
                sizeUnit={"px"}
                size={150}
                color={"#667eea"}
                loading={this.props.loading}
              />
            </div>
          </form>
        </div>
      </div>
    );
  }
}

export default Login;

