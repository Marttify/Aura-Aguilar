import {FiArrowLeft, FiTrash2} from "react-icons/fi";
import {Link} from "react-router";
import {useCart} from "../../context/CartContext";
import EmptyCart from "../../components/EmtyCart/EmtyCart";
import "./cart.css";
import {useNavigate} from "react-router";

function Cart() {
  const {
    cart,
    totalItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
    createOrder
  } = useCart();
  const navigate = useNavigate();

  const handleCheckout = async () => {
    const orderId = await createOrder();

    if (orderId) {
      navigate(`/order/${orderId}`);
    }
  };

  const total = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  if (cart.length === 0) {
    return (
      <EmptyCart />
    );
  }

  return (
    <main className="cart-page">
      <section className="cart-page-section">
        <header className="cart-header">
          <h1>Carrito de compras</h1>
          <p>Revisa tus productos antes de finalizar la compra.</p>
        </header>

        <div className="cart-layout">
          <section className="cart-items">
            {cart.map((item) => (
              <article key={item.id} className="cart-item">
                <Link to={`/product/${item.id}`} >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="cart-item-image"
                  />
                </Link>

                <div className="cart-item-info">
                  <h3>{item.name} - {item.selectedSize}</h3>

                  <p className="cart-item-price">
                    {(item.price ?? 0).toLocaleString("es-AR", {
                      style: "currency",
                      currency: "ARS",
                      maximumFractionDigits: 0,
                    })}
                  </p>

                  <div className="cart-quantity">
                    <button
                      onClick={() => decreaseQuantity(item.id)}
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() => increaseQuantity(item.id)}
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  className="cart-remove"
                  onClick={() => removeFromCart(item.id)}
                >
                  <FiTrash2 className="trash-icon" />
                </button>
              </article>
            ))}
            <Link
              to="/category/all"
              className="continue-shopping"
            >
              <FiArrowLeft />
              Seguir comprando
            </Link>
          </section>

          <aside className="cart-summary">
            <h2>Resumen</h2>

            <div className="summary-row">
              <span>Productos</span>
              <span>{totalItems}</span>
            </div>

            <div className="summary-row">
              <span>Envío</span>
              <span>Gratis</span>
            </div>

            <div className="summary-total">
              <span>Total</span>
              <span>
                {total.toLocaleString("es-AR", {
                  style: "currency",
                  currency: "ARS",
                  maximumFractionDigits: 0,
                })}
              </span>
            </div>
            <button
              className="clear-cart-btn"
              onClick={clearCart}
            >
              Vaciar carrito
            </button>

            <button
              className="checkout-btn"
              onClick={handleCheckout}
            >
              Finalizar compra
            </button>
          </aside>
        </div>
      </section>
    </main>
  );
}

export default Cart;