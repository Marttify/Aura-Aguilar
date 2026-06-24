import {Link} from "react-router";
import {FiShoppingCart} from "react-icons/fi";
import "./emptycart.css";

function EmptyCart() {
  return (
    <main className="empty-cart">
      <div className="empty-cart-card">
        <div className="empty-cart-icon">
          <FiShoppingCart />
        </div>

        <h1>Tu carrito está vacío</h1>

        <p>
          Empezá a armar tu pedido. Explorá nuestras chaquetas e indumentaria escolar
          confeccionadas con calidad, comodidad y estilo.
        </p>

        <Link to="/category/all" className="empty-cart-btn">
          Comprar ahora
        </Link>
      </div>
    </main>
  );
}

export default EmptyCart;