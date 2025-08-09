import TextField from "@mui/material/TextField";
import * as React from "react";
import InputAdornment from "@mui/material/InputAdornment";
import IconButton from "@mui/material/IconButton";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import Visibility from "@mui/icons-material/Visibility";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import Button from "@mui/material/Button";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

import "./index.css";

const Register = () => {
  const [showPassword, setShowPassword] = React.useState(false);
  const [fullName, setFullName] = React.useState("");
  const [emailAddress, setEmailAddress] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const navigate = useNavigate();

  const onChangeFullName = (event) => {
    setFullName(event.target.value);
  };

  const onChangeEmailAddress = (event) => {
    setEmailAddress(event.target.value);
  };

  const onChangePassword = (event) => {
    setPassword(event.target.value);
  };

  const onChangeConfirmPassword = (event) => {
    setConfirmPassword(event.target.value);
  };

  const onSubmitSuccessRegristration = () => {
    navigate("/login");
  };

  const handleClickShowPassword = () => setShowPassword((show) => !show);

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  const handleMouseUpPassword = (event) => {
    event.preventDefault();
  };

  const renderFullNameField = () => {
    return (
      <>
        <TextField
          value={fullName}
          onChange={onChangeFullName}
          required
          type="text"
          style={{
            width: "374px",
            height: "68px",
            opacity: 1,
          }}
          sx={{
            ".MuiInputLabel-root": {
              color: "#767676",
            },
            ".MuiOutlinedInput-root": {
              backgroundColor: "#ffffff",
              borderRadius: "12px",
              input: {
                fontFamily: "Inter",
                fontWeight: 400,
                fontStyle: "Regular",
                fontSize: "16px",
                lineHeight: "34px",
                letterSpacing: "0%",
                textAlign: "center",
                color: "#767676",
              },
              fieldSet: {
                border: "1px solid #767676",
                borderRadius: "12px",
              },
              "&.Mui-focused fieldset": {
                border: "1px solid #767676",
                color: "#767676",
              },
            },
          }}
          label="Full Name"
        />
      </>
    );
  };

  const renderEmailAddressField = () => {
    return (
      <>
        <TextField
          value={emailAddress}
          onChange={onChangeEmailAddress}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <MailOutlineIcon />
              </InputAdornment>
            ),
          }}
          required
          type="email"
          style={{
            width: "374px",
            height: "68px",
            opacity: 1,
          }}
          sx={{
            ".MuiInputLabel-root": {
              color: "#767676",
            },
            ".MuiOutlinedInput-root": {
              backgroundColor: "#ffffff",
              borderRadius: "12px",
              input: {
                fontFamily: "Inter",
                fontWeight: 400,
                fontStyle: "Regular",
                fontSize: "16px",
                lineHeight: "34px",
                letterSpacing: "0%",
                textAlign: "center",
                color: "#767676",
              },
              fieldSet: {
                border: "1px solid #767676",
                borderRadius: "12px",
              },
              "&.Mui-focused fieldset": {
                border: "1px solid #767676",
                color: "#767676",
              },
            },
          }}
          label="Email Address"
        />
      </>
    );
  };

  const renderPasswordField = () => {
    return (
      <>
        <TextField
          id="password"
          value={password}
          type="password"
          onChange={onChangePassword}
          required
          style={{
            width: "374px",
            height: "68px",
            opacity: 1,
          }}
          sx={{
            ".MuiInputLabel-root": {
              color: "#767676",
            },
            ".MuiOutlinedInput-root": {
              backgroundColor: "#ffffff",
              borderRadius: "12px",
              input: {
                fontFamily: "Inter",
                fontWeight: 400,
                fontStyle: "Regular",
                fontSize: "16px",
                lineHeight: "34px",
                letterSpacing: "0%",
                textAlign: "center",
                color: "#767676",
              },
              fieldSet: {
                border: "1px solid #767676",
                borderRadius: "12px",
              },
              "&.Mui-focused fieldset": {
                border: "1px solid #767676",
                color: "#767676",
              },
            },
          }}
          label="Password"
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  aria-label={
                    showPassword ? "hide the password" : "display the password"
                  }
                  onClick={handleClickShowPassword}
                  onMouseDown={handleMouseDownPassword}
                  onMouseUp={handleMouseUpPassword}
                  edge="end"
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
      </>
    );
  };

  const renderConfirmPasswordField = () => {
    return (
      <>
        <TextField
          value={confirmPassword}
          onChange={onChangeConfirmPassword}
          type="password"
          required
          style={{
            width: "374px",
            height: "68px",
            opacity: 1,
          }}
          sx={{
            ".MuiInputLabel-root": {
              color: "#767676",
            },
            ".MuiOutlinedInput-root": {
              backgroundColor: "#ffffff",
              borderRadius: "12px",
              input: {
                fontFamily: "Inter",
                fontWeight: 400,
                fontStyle: "Regular",
                fontSize: "16px",
                lineHeight: "34px",
                letterSpacing: "0%",
                textAlign: "center",
                color: "#767676",
              },
              fieldSet: {
                border: "1px solid #767676",
                borderRadius: "12px",
              },
              "&.Mui-focused fieldset": {
                border: "1px solid #767676",
                color: "#767676",
              },
            },
          }}
          label="Confirm Password"
          id="confirmPassword"
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  aria-label={
                    showPassword ? "hide the password" : "display the password"
                  }
                  onClick={handleClickShowPassword}
                  onMouseDown={handleMouseDownPassword}
                  onMouseUp={handleMouseUpPassword}
                  edge="end"
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
      </>
    );
  };

  const onSubmitRestrationForm = (event) => {
    event.preventDefault();

    const userRegistrationDetails = {
      fullName,
      emailAddress,
      password,
      confirmPassword,
    };

    if (password === confirmPassword) {
      localStorage.setItem(
        "userRegistrationDetails",
        JSON.stringify(userRegistrationDetails)
      );
      onSubmitSuccessRegristration();
    } else {
      alert("Password Should be Same");
    }
  };

  return (
    <div className="register-page-container">
      <div className="register-page-content-container">
        <div className="join-glow-containerr">
          <img
            src="https://i.imghippo.com/files/JXn7194pYQ.png"
            alt="atatusBar"
            className="status-bar"
          />
          <h1 className="join-the-glow-heading">Join The Glow!</h1>
        </div>
        <form
          className="input-form-container"
          onSubmit={onSubmitRestrationForm}
        >
          <div>{renderFullNameField()}</div>
          <div>{renderEmailAddressField()}</div>
          <div>{renderPasswordField()}</div>
          <div>{renderConfirmPasswordField()}</div>
          <Button
            type="submit"
            variant="contained"
            style={{
              width: "374px",
              height: "61px",
              opacity: 1,
              borderRadius: "16px",
              paddingTop: "16px",
              paddingRight: "32px",
              paddingBottom: "16px",
              paddingLeft: "32px",
              gap: "10px",
              backgroundColor: "#B84953",
              color: "#ffffff",
              fontFamily: "Inter",
              fontWeight: 500,
              fontStyle: "Medium",
              fontSize: "24px",
              lineHeight: "21px",
              letterSpacing: " -0.32px",
              textAlign: "center",
              marginTop: "35px",
            }}
          >
            Create Account
          </Button>
        </form>
        <p className="already-a-member-text">
          Already a Member?
          <Link to="/login" className="link-text">
            <span className="login-now-text"> Log In</span>
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
