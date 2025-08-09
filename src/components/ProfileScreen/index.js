import MoreHorizOutlinedIcon from "@mui/icons-material/MoreHorizOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import ArrowForwardIosOutlinedIcon from "@mui/icons-material/ArrowForwardIosOutlined";
import WorkHistoryOutlinedIcon from "@mui/icons-material/WorkHistoryOutlined";
import TranslateOutlinedIcon from "@mui/icons-material/TranslateOutlined";
import NotificationsNoneOutlinedIcon from "@mui/icons-material/NotificationsNoneOutlined";
import HelpOutlineOutlinedIcon from "@mui/icons-material/HelpOutlineOutlined";
import PrivacyTipOutlinedIcon from "@mui/icons-material/PrivacyTipOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import NavBar from "../NavBar";
import { useNavigate } from "react-router-dom";

import "./index.css";

const ProfileScreen = () => {
  const navigate = useNavigate();

  const onClickLogOut = () => {
    localStorage.removeItem("userRegistrationDetails");
    navigate("/login");
  };

  return (
    <div className="profile-screen-container">
      <div className="profile-screen-content-container">
        <img
          src="https://i.imghippo.com/files/sQca7670Rtk.png"
          alt="statuBar"
          className="status-bar"
        />
        <div className="profile-text-menu-icon-container">
          <h1 className="profile-heading-text">Profile</h1>
          <MoreHorizOutlinedIcon
            style={{
              width: "40px",
              height: "40px",
              opacity: 1,
              borderRadius: "99px",
              gap: "10px",
              padding: "10px",
              backgroundColor: "#ffffff",
            }}
          />
        </div>
        <div className="profile-image-name-email-icon-container">
          <div className="profile-image-name-email-container">
            <img
              src="https://i.imghippo.com/files/qUMd3987es.png"
              alt="profileIg"
              className="profile-img"
            />
            <div className="profile-name-email-container">
              <h3 className="profile-name-text">Olivia</h3>
              <h4 className="profile-mail-text">Oliva@gmail.com</h4>
            </div>
          </div>
          <img
            src="https://i.imghippo.com/files/QHfA9592zvs.png"
            className="edit-icon"
            alt="regularEdit"
          />
        </div>

        <div className="address-container">
          <div className="icon-address-description-container">
            <div className="location-icon-title-description-contianer">
              <LocationOnOutlinedIcon
                style={{
                  width: "24px",
                  height: "24px",
                }}
              />
              <div className="address-text-description-container">
                <h4 className="address-text">Address</h4>
                <h4 className="address-description">
                  Manage your saved address
                </h4>
              </div>
            </div>

            <ArrowForwardIosOutlinedIcon
              style={{
                width: "12px",
                height: "24px",
                opacity: 1,
              }}
            />
          </div>

          <div className="icon-address-description-container">
            <div className="location-icon-title-description-contianer">
              <WorkHistoryOutlinedIcon
                style={{
                  width: "24px",
                  height: "24px",
                }}
              />
              <div className="address-text-description-container">
                <h4 className="address-text">Order History</h4>
                <h4 className="address-description">View your past orders</h4>
              </div>
            </div>

            <ArrowForwardIosOutlinedIcon
              style={{
                width: "12px",
                height: "24px",
                opacity: 1,
              }}
            />
          </div>

          <div className="icon-address-description-container">
            <div className="location-icon-title-description-contianer">
              <TranslateOutlinedIcon
                style={{
                  width: "24px",
                  height: "24px",
                }}
              />
              <h4 className="address-text">Language</h4>
            </div>

            <ArrowForwardIosOutlinedIcon
              style={{
                width: "12px",
                height: "24px",
                opacity: 1,
              }}
            />
          </div>

          <div className="icon-address-description-container">
            <div className="location-icon-title-description-contianer">
              <NotificationsNoneOutlinedIcon
                style={{
                  width: "24px",
                  height: "24px",
                }}
              />
              <h4 className="address-text">Notifications</h4>
            </div>

            <ArrowForwardIosOutlinedIcon
              style={{
                width: "12px",
                height: "24px",
                opacity: 1,
              }}
            />
          </div>
        </div>

        <div className="about-container">
          <div className="icon-address-description-container">
            <div className="location-icon-title-description-contianer">
              <img
                src="https://i.imghippo.com/files/sENj8086s.png"
                alt="contact"
                className="contact-image"
              />
              <h4 className="address-text">Contact Us</h4>
            </div>

            <ArrowForwardIosOutlinedIcon
              style={{
                width: "12px",
                height: "24px",
                opacity: 1,
              }}
            />
          </div>

          <div className="icon-address-description-container">
            <div className="location-icon-title-description-contianer">
              <HelpOutlineOutlinedIcon
                style={{
                  width: "24px",
                  height: "24px",
                }}
              />
              <h4 className="address-text">Get Help</h4>
            </div>

            <ArrowForwardIosOutlinedIcon
              style={{
                width: "12px",
                height: "24px",
                opacity: 1,
              }}
            />
          </div>

          <div className="icon-address-description-container">
            <div className="location-icon-title-description-contianer">
              <SettingsOutlinedIcon
                style={{
                  width: "24px",
                  height: "24px",
                }}
              />
              <h4 className="address-text">Terms and Conditions</h4>
            </div>

            <ArrowForwardIosOutlinedIcon
              style={{
                width: "12px",
                height: "24px",
                opacity: 1,
              }}
            />
          </div>

          <div className="icon-address-description-container">
            <div className="location-icon-title-description-contianer">
              <PrivacyTipOutlinedIcon
                style={{
                  width: "24px",
                  height: "24px",
                }}
              />
              <h4 className="address-text">Privacy Policy</h4>
            </div>

            <ArrowForwardIosOutlinedIcon
              style={{
                width: "12px",
                height: "24px",
                opacity: 1,
              }}
            />
          </div>

          <div className="icon-address-description-container">
            <div className="location-icon-title-description-contianer">
              <img
                src="https://i.imghippo.com/files/k8133ZJI.png"
                alt="contact"
                className="contact-image"
              />
              <h4 onClick={onClickLogOut} className="logout-text">
                Log Out
              </h4>
            </div>
          </div>
        </div>
        <NavBar />
      </div>
    </div>
  );
};

export default ProfileScreen;
