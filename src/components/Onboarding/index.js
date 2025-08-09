import Button from "@mui/material/Button";
import { Link } from "react-router-dom";

import "./index.css";

const Onboarding = () => {
  return (
    <div className="onboarding-container">
      <div className="onboarding-content-container">
        <div className="thumbnail-image-container">
          <img
            src="https://i.imghippo.com/files/RfDi1613xHQ.png"
            alt="statusBar"
            className="status-bar"
          />
          <h1 className="viorra-heading">Viorra</h1>
        </div>
        <div className="description-button-loader-container">
          <p className="your-beauty">Your Beauty, Delivered.</p>
          <Link to="/login">
            <Button
              variant="contained"
              style={{
                width: "195px",
                height: "56px",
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
                fontSize: "20px",
                lineHeight: "21px",
                letterSpacing: " -0.32px",
                textAlign: "center",
                marginTop: "50px",
              }}
            >
              Get Started
            </Button>
          </Link>
          <img
            src="https://i.imghippo.com/files/LQs7663mE.png"
            alt="loading"
            className="loading"
          />
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
