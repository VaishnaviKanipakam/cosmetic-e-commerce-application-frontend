import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Onboarding from "./components/Onboarding";
import Login from "./components/Login";
import Register from "./components/Register";
import ProductListScreen from "./components/ProductListScreen";
import ProductDetails from "./components/ProductDetails";
import ProfileScreen from "./components/ProfileScreen";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route exact path="/" element={<Onboarding />}></Route>
        <Route exact path="/login" element={<Login />}></Route>
        <Route exact path="/register" element={<Register />}></Route>
        <Route
          exact
          path="/product-list-screen"
          element={<ProductListScreen />}
        ></Route>
        <Route
          exact
          path="/product-list-screen/product-details/:id"
          element={<ProductDetails />}
        ></Route>
        <Route
          exact
          path="/profile-screen"
          element={<ProfileScreen />}
        ></Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
