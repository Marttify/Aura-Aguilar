import { useState, useEffect } from "react";
import { useParams } from "react-router";
import { collection, getDocs } from "firebase/firestore";

import { db } from "../../../firebase";

import ItemList from "../ItemList/ItemList";
import Loading from "./Loading/Loading";
import "./itemlistcontainer.css";

const ItemListContainer = () => {
  const { category } = useParams();

  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  console.log(products)
  useEffect(() => {
    setIsLoading(true);

    const productsRef = collection(db, "products");

    getDocs(productsRef)
      .then((snapshot) => {
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        if (category && category !== "all") {
          setProducts(data.filter((p) => p.category === category));
        } else {
          setProducts(data);
        }
      })
      .catch((err) => setError(err.message))
      .finally(() => setIsLoading(false));
  }, [category]);

  if (isLoading) return <Loading />;
  if (error) return <div>404 - {error}</div>;

  return (
    <section className="section-items-container">
      <div className="section-header">
        <h2 className="section-title">
          {category && category !== "all"
            ? category.charAt(0).toUpperCase() + category.slice(1)
            : "Nuestros Productos"}
        </h2>

        <p className="section-subtitle">
          {category && category !== "all"
            ? `Explora nuestra selección de ${category}`
            : "Descubre chaquetas, remeras y ropa para tu escuela"}
        </p>
      </div>

      <ItemList products={products} />
    </section>
  );
};

export default ItemListContainer;