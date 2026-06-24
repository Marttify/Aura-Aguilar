import {Link} from "react-router";
import "./item.css";

const Item = ({product}) => {
  return (
    <article
      className={`item ${product.disabled === true ? "item-disabled" : ""}`}
    >
      <Link to={!product.disabled && `/product/${product.id}` || ''}>
        <div className="img-item-container">
          <img className="img-item" src={product.image} alt="Logo-Product" />
        </div>

        <div className="text-item-container">
          <p className="title-item">{product.name}</p>
          <p className="price-item">
            ${product.price.toLocaleString("es-AR")}
          </p>

          <p className="item__installments">
            {product.installments}
          </p>

          {product.shipping && (
            <p className="item__shipping">
              Envío gratis
            </p>
          )}
        </div>
      </Link>
    </article >
  )
}

export default Item