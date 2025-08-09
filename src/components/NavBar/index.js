import * as React from "react";
import BottomNavigation from "@mui/material/BottomNavigation";
import BottomNavigationAction from "@mui/material/BottomNavigationAction";
import HomeIcon from "@mui/icons-material/Home";
import LocalOfferOutlinedIcon from "@mui/icons-material/LocalOfferOutlined";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import { Link } from "react-router-dom";

import "./index.css";

const NavBar = () => {
  const [value, setValue] = React.useState("recents");

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <BottomNavigation
      sx={{ width: "385px", marginTop: "30px", position: "fixed", bottom: 0 }}
      value={value}
      onChange={handleChange}
    >
      <Link to="/product-list-screen">
        <BottomNavigationAction
          label="Home"
          value="home"
          icon={<HomeIcon style={{ width: "34px", height: "31px" }} />}
          sx={{
            color: "#636363",
            "&.Mui-selected": {
              color: "#CC3D3D",
            },
          }}
        />
      </Link>
      <BottomNavigationAction
        label="Offers"
        value="offers"
        icon={
          <LocalOfferOutlinedIcon style={{ width: "34px", height: "31px" }} />
        }
        sx={{
          color: "#636363",
          "&.Mui-selected": {
            color: "#CC3D3D",
          },
        }}
      />
      <BottomNavigationAction
        label="Wishlist"
        value="wishlist"
        icon={
          <FavoriteBorderOutlinedIcon
            style={{ width: "34px", height: "31px" }}
          />
        }
        sx={{
          color: "#636363",
          "&.Mui-selected": {
            color: "#CC3D3D",
          },
        }}
      />
      <Link to="/profile-screen">
        <BottomNavigationAction
          label="Profile"
          value="profile"
          icon={
            <AccountCircleOutlinedIcon
              style={{ width: "34px", height: "31px" }}
            />
          }
          sx={{
            color: "#636363",
            "&.Mui-selected": {
              color: "#CC3D3D",
            },
          }}
        />
      </Link>
    </BottomNavigation>
  );
};

export default NavBar;
