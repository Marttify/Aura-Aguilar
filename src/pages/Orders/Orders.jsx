import {useEffect, useState} from "react";
import {Link} from "react-router";
import {collection, getDocs, query, orderBy} from "firebase/firestore";
import {db} from "../../../firebase";
import "./orders.css";
import Loading from "../../components/Loading/Loading";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getOrders = async () => {
      try {
        const ordersRef = collection(db, "orders");
        const q = query(ordersRef, orderBy("createdAt", "desc"));

        const snapshot = await getDocs(q);

        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setOrders(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    getOrders();
  }, []);

  if (loading) {
    return (
      <Loading/>
    );
  }

  if (orders.length === 0) {
    return (
      <main className="orders">
        <h2>No hay órdenes registradas.</h2>
      </main>
    );
  }

  return (
    <main className="orders">
      <section className="orders-container">

        <h1>Órdenes de compra</h1>

        <div className="orders-grid">
          {orders.map((order) => (
            <article
              key={order.id}
              className="order-card"
            >
              <div className="order-card-container">

                <h3>Orden #{order.id.slice(0, 8)}</h3>

                <p>
                  <strong>Estado:</strong> {order.status}
                </p>

                <p>
                  <strong>Productos:</strong> {order.totalItems}
                </p>

                <p>
                  <strong>Total:</strong>{" "}
                  {order.totalPrice.toLocaleString("es-AR", {
                    style: "currency",
                    currency: "ARS",
                    maximumFractionDigits: 0,
                  })}
                </p>

              </div>
              <Link
                to={`/order/${order.id}`}
                className="view-order"
              >
                Ver detalle
              </Link>
            </article>
          ))}
        </div>

      </section>
    </main>
  );
}

export default Orders;