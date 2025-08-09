import { useEffect, useState } from "react";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import Input from "@mui/joy/Input";
import Button from "@mui/joy/Button";
import SearchIcon from "@mui/icons-material/Search";
import ProductItem from "../ProductItem";
import NavBar from "../NavBar";

import "./index.css";

const ProductListScreen = () => {
  const [productsList, setProductsList] = useState([]);
  const [searchInput, setSearchInput] = useState("");

  const onChangeSearchInput = event => {
    setSearchInput(event.target.value)
  }

  const getAllProducts = async () => {
    const url = "https://dummyjson.com/products";

    const options = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    };
    const response = await fetch(url, options);
    if (response.ok === true) {
      const productsData = await response.json();
      const updatedProductsData = productsData.products.map((eachProduct) => ({
        id: eachProduct.id,
        thumbnailImg: eachProduct.thumbnail,
        title: eachProduct.title,
        price: eachProduct.price,
      }));
      setProductsList(updatedProductsData);
    }
  };

  useEffect(() => {
    getAllProducts();
  }, []);

  const filterdProductsList = productsList.filter(eachProduct => (
    eachProduct.title.toLocaleLowerCase().includes(searchInput.toLocaleLowerCase())
  ))

  return (
    <div className="product-list-screen-container">
      <div className="product-list-screen-content-container">
        <div className="header-container">
          <img
            src="https://i.imghippo.com/files/sQca7670Rtk.png"
            alt="statusBar"
            className="status-bar"
          />
          <div className="heading-shopping-icons-container">
            <h1 className="viorra-heading">Viorra</h1>
            <div>
              <NotificationsNoneIcon
                style={{
                  width: "24px",
                  height: "24px",
                  opacity: 1,
                  color: "#000000",
                }}
              />
              <ShoppingBagOutlinedIcon
                style={{
                  width: "24px",
                  height: "24px",
                  opacity: 1,
                  color: "#000000",
                  marginLeft: "30px",
                }}
              />
            </div>
          </div>
          <Input
          value={searchInput}
          onChange={onChangeSearchInput}
            style={{
              width: "379px",
              height: "42px",
              borderRadius: "24px",
              borderWidth: "0.6px",
              alignSelf: "center",
              color: "#4B4B4B",
              fontFamily: "Inter",
              fontWeight: 400,
              fontStyle: "Regular",
              fontSize: "12px",
              lineHeight: "21px",
              letterSpacing: "-0.32px",
              textAlign: "center",
              border: "1px solid #8F8F8F",
              marginBottom: "20px",
            }}
            placeholder="Search for all products"
            startDecorator={
              <Button
                style={{
                  backgroundColor: "transparent",
                  width: "24px",
                  height: "24px",
                }}
              >
                <SearchIcon
                  style={{
                    color: "#8F8F8F",
                  }}
                />
              </Button>
            }
          />
        </div>
        <div className="best-products-filter-container">
          <div className="products-heding-count-container">
            <h1 className="gest-products-text">Best Products</h1>
            <p className="products-count-text">114 products</p>
          </div>
          <select className="apply-filter">
            <option className="option-item">Apply Filter</option>
            <option className="option-item">low-high</option>
            <option className="option-item">high-low</option>
          </select>
        </div>
        <ul className="products-list-container">
          {filterdProductsList.map((eachProduct) => (
            <ProductItem key={eachProduct.id} productsDetails={eachProduct} />
          ))}
        </ul>
        <NavBar />
      </div>
    </div>
  );
};

export default ProductListScreen;
