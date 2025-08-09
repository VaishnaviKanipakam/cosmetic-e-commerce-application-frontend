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

const Login = () => {
  const [showPassword, setShowPassword] = React.useState(false);
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const navigate = useNavigate();

  const onChangeEmail = (event) => {
    setEmail(event.target.value);
  };

  const onChangePassword = (event) => {
    setPassword(event.target.value);
  };

  const onSubmitSuccessLogin = () => {
    navigate("/product-list-screen");
  };

  const handleClickShowPassword = () => setShowPassword((show) => !show);

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  const handleMouseUpPassword = (event) => {
    event.preventDefault();
  };

  const renderEnterYourEmailIdField = () => {
    return (
      <>
        <TextField
          value={email}
          onChange={onChangeEmail}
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
          label="Enter your email Id"
        />
      </>
    );
  };

  const renderPasswordField = () => {
    return (
      <>
        <TextField
          type="password"
          value={password}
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

  const onSubmitLoginForm = (event) => {
    event.preventDefault();

    const userloginDetails = { email, password };

    const localstorageUserDetails = JSON.parse(
      localStorage.getItem("userRegistrationDetails")
    );

    if (
      userloginDetails.email === localstorageUserDetails.emailAddress &&
      userloginDetails.password === localstorageUserDetails.password
    ) {
      onSubmitSuccessLogin();
    }
  };

  return (
    <div className="login-container">
      <div className="login-content-container">
        <div className="hello-again-container">
          <img
            src="https://i.imghippo.com/files/JXn7194pYQ.png"
            alt="atatusBar"
            className="status-bar"
          />
          <h1 className="hello-again-heading">Hello Again!</h1>
          <p className="welcome-back-text">Welcome back you’ve been missed.</p>
        </div>
        <form className="input-field-container" onSubmit={onSubmitLoginForm}>
          <div>{renderEnterYourEmailIdField()}</div>
          <div>{renderPasswordField()}</div>
          <p className="forgot-password-text">Forgot password</p>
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
              marginTop: "20px",
              alignSelf: "center",
            }}
          >
            Login
          </Button>
        </form>

        <img
          src="https://i.imghippo.com/files/WDJb6279XM.png"
          alt="continueWith"
          className="continue-with"
        />
        <div className="sociamedia-images-contianer">
          <img
            src="https://i.imghippo.com/files/ishE8702r.png"
            alt="googleLogo"
            className="social-media-img"
          />
          <img
            src="https://i.imghippo.com/files/isW5045lZM.png"
            alt="appleLogo"
            className="social-media-img"
          />

          <img
            src="https://i.imghippo.com/files/TOe2182iIg.png"
            alt="facebookLogo4"
            className="social-media-img"
          />
        </div>

        <p className="not-a-member-text">
          Not a Member?
          <Link to="/register" className="link-text">
            <span className="register-now-text"> Register Now</span>
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
