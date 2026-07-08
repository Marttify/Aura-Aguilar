import {useEffect, useState} from "react";
import {useParams, Link} from "react-router";
import {doc, getDoc} from "firebase/firestore";
import {db} from "../../../firebase";
import "./order.css";
import Loading from "../../components/Loading/Loading";
import {FiArrowLeft} from "react-icons/fi";

function Order() {
  const {orderId} = useParams();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getOrder = async () => {
      try {
        const docRef = doc(db, "orders", orderId);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setOrder({
            id: docSnap.id,
            ...docSnap.data(),
          });
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    getOrder();
  }, [orderId]);

  if (loading) return <Loading />;

  if (!order) {
    return <h2>Orden no encontrada.</h2>;
  }

  return (
    <main className="order">
      <div className="order-card-container">
        <Link
          to={`/orders`}
          className="order-back-button"
        >
          <FiArrowLeft />
          Volver
        </Link>
        <section className="order-card">

          <h1>¡Compra realizada con éxito!</h1>

          <p>
            Tu pedido fue registrado correctamente.
          </p>

          <p>
            <strong>Número de orden:</strong> {order.id}
          </p>

          <p>
            <strong>Estado:</strong>
            <span className="order-status">{order.status}</span>
          </p>

          <h2>Productos</h2>

          <div className="order-items">
            {order.items.map((item) => (
              <article
                key={`${item.productId}-${item.selectedSize}-${item.selectedColor}`}
                className="order-item"
              >
                <h3>{item.name}</h3>

                <p>SKU: {item.sku}</p>

                <p>Color: {item.selectedColor}</p>

                <p>Talle: {item.selectedSize}</p>

                <p>Cantidad: {item.quantity}</p>

                <p>
                  {(item.price * item.quantity).toLocaleString("es-AR", {
                    style: "currency",
                    currency: "ARS",
                    maximumFractionDigits: 0,
                  })}
                </p>
              </article>
            ))}
          </div>

          <hr />

          <div className="order-total">
            <span>Total abonado</span>

            <span>
              {order.totalPrice.toLocaleString("es-AR", {
                style: "currency",
                currency: "ARS",
                maximumFractionDigits: 0,
              })}
            </span>
          </div>

          <Link
            to="/"
            className="back-home"
          >
            Volver al inicio
          </Link>

        </section>
      </div>

    </main>
  );
}

export default Order;