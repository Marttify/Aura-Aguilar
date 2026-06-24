import {getProducts} from "../../data/products.js";
import {useState, useEffect} from "react";
import ItemList from "../ItemList/ItemList";
import {useParams} from "react-router";
import './itemlistcontainer.css'
import Loading from "./Loading/Loading.jsx";

const ItemListContainer = () => {
  const {category} = useParams();

  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setIsLoading(true);

    getProducts()
      .then((data) => {
        if (category !== "all") {
          const filtered = category
            ? data.filter((p) => p.category === category)
            : data;
            setProducts(filtered);
        } else {
          setProducts(data)
        }

      })
      .catch((err) => setError(err))
      .finally(() => setIsLoading(false));
  }, [category]);

  if (isLoading) return <Loading />;
  if (error) return <div>404 - {error}</div>;

  return (
    <section className="section-items-container" >
      <div className="section-header">
        <h2 className="section-title">
          {
            category && category !== "all"
            ? category.charAt(0).toUpperCase() + category.slice(1)
            : "Nuestros Productos"}
        </h2>

        <p className="section-subtitle">
          {category && category !== "all"
            ? `Explora nuestra selección de ${category}`
            : "Descubre herramientas, repuestos y productos para tu jardín"}
        </p>
      </div>
      <ItemList products={products} />
    </section>
  );
};

export default ItemListContainer;