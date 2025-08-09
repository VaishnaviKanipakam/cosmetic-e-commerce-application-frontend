import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import { Link } from "react-router-dom";

import "./index.css";

const ProductItem = (props) => {
  const { productsDetails } = props;
  const { id, thumbnailImg, price, title } = productsDetails;
  return (
    <Link to={`product-details/${id}`} className="link-container">
      <li className="product-item-container">
        <img src={thumbnailImg} alt={title} className="product-img" />
        <h3 className="product-title">{title}</h3>
        <div className="price-rating-icon-container">
          <h5 className="product-price">${price}</h5>
          <FavoriteBorderOutlinedIcon
            style={{
              width: "32px",
              height: "28px",
              opacity: 1,
              gap: "10px",
              padding: "4px",
              color: "#4B4B4B",
            }}
          />
        </div>
      </li>
    </Link>
  );
};

export default ProductItem;
