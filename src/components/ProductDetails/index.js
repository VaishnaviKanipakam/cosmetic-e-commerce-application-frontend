import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import Button from "@mui/material/Button";
import ShareIcon from "@mui/icons-material/Share";
import Rating from "@mui/material/Rating";

import "./index.css";

const ProductDetails = () => {
  const { id } = useParams();
  const [productDetails, setProductDetails] = useState([]);
  const [value, setValue] = useState(2);

  const getProductDetails = async () => {
    const url = `https://dummyjson.com/products/${id}`;

    const options = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    };
    const response = await fetch(url, options);
    if (response.ok === true) {
      const productData = await response.json();
      setProductDetails(productData);
    }
  };

  useEffect(() => {
    getProductDetails();
  }, []);

  return (
    <div className="productDetails-container">
      <div className="productDetails-content-container">
        <img
          src="https://i.imghippo.com/files/sQca7670Rtk.png"
          alt="statusBar"
          className="status-bar"
        />

        <img
          src={productDetails.images}
          alt={productDetails.title}
          className="product-image"
        />

        <div className="view-similar-button-share-icon-container">
          <Button
            variant="outlined"
            style={{
              width: "100px",
              height: "27px",
              opacity: 1,
              borderRadius: "99px",
              gap: "10px",
              padding: "10px",
              border: "1px solid #B84953",
              color: "#B84953",
              fontFamily: "Inter",
              fontWeight: 500,
              fontStyle: "Medium",
              fontSize: "10px",
              lineHeight: "21px",
              letterSpacing: "2%",
              textAlign: "center",
            }}
          >
            View Similar
          </Button>
          <ShareIcon style={{ width: "33px", height: "33px" }} />
        </div>
        <h1 className="product-title-text">{productDetails.title}</h1>
        <p className="product-description">{productDetails.description}</p>

        <div className="rating-icon-text-container">
          <Rating
            style={{
              color: "#070707",
              marginRight: "20px",
              marginLeft: "20px",
            }}
            name="simple-controlled"
            value={value}
            onChange={(event, newValue) => {
              setValue(newValue);
            }}
          />
          <h3 className="rating-text">{productDetails.rating}/5</h3>
        </div>
        <hr className="line-6" />
        <h3 className="brand">
          Sold by: <span className="brand-span">{productDetails.brand}</span>
        </h3>
        <div className="price-add-tag-button-container">
          <div className="price-container">
            <h2 className="product-price-text">${productDetails.price}</h2>
            <h2 className="discount-percentage">
              ${productDetails.discountPercentage}
            </h2>
          </div>
          <Button
            variant="contained"
            style={{
              width: "238px",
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
              fontSize: "24px",
              lineHeight: "21px",
              letterSpacing: "-0.32px",
              textAlign: "center",
            }}
          >
            Add to Bag
          </Button>
        </div>
        <h3 className="highlights">Highlights</h3>
        <div className="highlights-container">
          <div className="left-side-container">
            <div>
              <p className="highlight-title">width</p>
              <p className="highlight-text">
                {productDetails.dimensions?.width}
              </p>
            </div>
            <div>
              <p className="highlight-title">Warranty</p>
              <p className="highlight-text">
                {productDetails.warrantyInformation}
              </p>
            </div>
          </div>
          <hr className="line-7" />
          <div className="right-side-container">
            <div>
              <p className="highlight-title">Height</p>
              <p className="highlight-text">
                {productDetails.dimensions?.height}
              </p>
            </div>
            <div>
              <p className="highlight-title">Shipping</p>
              <p className="highlight-text">
                {productDetails.shippingInformation}
              </p>
            </div>
          </div>
        </div>
        <h2 className="ratings-reviews-text">Ratings & Reviews</h2>
        <ul className="ratings-reviews-ul-container">
          {productDetails.reviews?.map((eachReview) => (
            <li className="ratings-reviews-container">
              <div className="profile-photo-name-email-comment-container">
                <div className="profile-image-name-email-container">
                  <img
                    src="https://i.imghippo.com/files/ywk3078hg.jpg"
                    alt={eachReview.reviewerName}
                    className="reviewer-img"
                  />
                  <div className="reviewer-name-email-container">
                    <h5 className="reviewer-name">{eachReview.reviewerName}</h5>
                    <h5 className="reviewer-mail">
                      {eachReview.reviewerEmail}
                    </h5>
                  </div>
                </div>
                <h3 className="reviewer-comment">{eachReview.comment}</h3>
              </div>
              <Rating
                style={{
                  color: "#070707",
                  marginRight: "20px",
                  marginTop: "20px",
                }}
                name="simple-controlled"
                value={value}
                onChange={(event, newValue) => {
                  setValue(newValue);
                }}
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ProductDetails;
