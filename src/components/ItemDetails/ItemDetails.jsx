import {Link, useParams} from "react-router";
import {useEffect, useState} from "react";
import {FiTruck, FiRefreshCcw, FiCreditCard, FiArrowLeft} from "react-icons/fi";
import {FaWhatsapp} from "react-icons/fa";
import ItemDetailsLoading from "./Loading/ItemDetailsLoading";
import {getProducts} from "../../data/products";
import {useCart} from "../../context/CartContext";
import Error from "../Error/Error";
import "./itemdetails.css";

function ItemDetails() {
  const {productId} = useParams();
  const {addToCart} = useCart();

  const [product, setProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");

  const WHATSAPP_NUMBER = "5493426281706";

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setIsLoading(true);

    getProducts()
      .then((data) => {
        const foundProduct = data.find(
          (p) => p.id === Number(productId)
        );

        if (!foundProduct) {
          throw new Error("Producto no encontrado");
        }

        setProduct(foundProduct);
        setSelectedSize(foundProduct.sizes?.[0] || "");
        setSelectedColor(foundProduct.colors?.[0] || "");
      })
      .catch((err) => setError(err.message))
      .finally(() => setIsLoading(false));
  }, [productId]);

  if (isLoading) return <ItemDetailsLoading />;

  if (error) {
    return (
      <Error
        statusCode={404}
        message="Producto no encontrado"
      />
    );
  }

  const whatsappMessage = encodeURIComponent(
    `
      Hola Aura

      Estoy interesado/a en:

      • Producto: ${product.name}
      • SKU: ${product.sku}
      • Color: ${selectedColor}
      • Talle: ${selectedSize}
      • Precio: $${product.price.toLocaleString("es-AR")}

      Quedo atento/a a su respuesta. Muchas gracias.
    `
  );

  return (
    <section className="item-details">

      <Link
        to={`/category/${product.category}`}
        className="back-button"
      >
        <FiArrowLeft />
        Volver
      </Link>

      <div className="product-card">

        <div className="product-image">
          <img
            src={product.image}
            alt={product.name}
          />
        </div>

        <div className="product-info">

          <span className="product-category">
            {product.category}
          </span>

          <h1>{product.name}</h1>

          <p className="product-price">
            ${product.price.toLocaleString("es-AR")}
          </p>

          <p className="installments">
            {product.installments}
          </p>

          <p className="stock">
            Stock disponible: {product.stock}
          </p>

          <div className="selectors">

            <div>
              <label>Color</label>

              <select
                value={selectedColor}
                onChange={(e) =>
                  setSelectedColor(e.target.value)
                }
              >
                {product.colors.map((color) => (
                  <option key={color}>
                    {color}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label>Talle</label>

              <select
                value={selectedSize}
                onChange={(e) =>
                  setSelectedSize(e.target.value)
                }
              >
                {product.sizes.map((size) => (
                  <option key={size}>
                    {size}
                  </option>
                ))}
              </select>
            </div>

          </div>

          <div className="actions">

            <button
              className="btn-primary"
              onClick={() =>
                addToCart({
                  ...product,
                  selectedSize,
                  selectedColor,
                })
              }
            >
              Agregar al carrito
            </button>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              <FaWhatsapp />
              Consultar
            </a>

          </div>

          <div className="benefits">
            <div className="benefit-item">
              <FiTruck />
              <span>Envíos a todo el país</span>
            </div>

            <div className="benefit-item">
              <FiRefreshCcw />
              <span>Cambios dentro de 30 días</span>
            </div>

            <div className="benefit-item">
              <FiCreditCard />
              <span>Pago seguro</span>
            </div>
          </div>

        </div>

      </div>

      <div className="product-extra-info">

        <details>
          <summary>Descripción</summary>
          <p>{product.description}</p>
        </details>

        <details>
          <summary>Características</summary>

          <ul>
            {product.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        </details>

        <details>
          <summary>Guía de talles</summary>

          {Object.entries(product.measurements).map(
            ([size, value]) => (
              <p key={size}>
                <strong>{size}</strong>: {value}
              </p>
            )
          )}
        </details>

        <details>
          <summary>Cuidados</summary>

          <ul>
            {product.care.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </details>

      </div>

    </section>
  );
}

export default ItemDetails;