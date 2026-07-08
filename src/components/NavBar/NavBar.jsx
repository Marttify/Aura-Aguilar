import {Link, NavLink} from "react-router";
import {FiShoppingCart} from "react-icons/fi";
import {useCart} from "../../context/CartContext";
import "./navbar.css";

const NavBar = () => {
  const {totalItems} = useCart();

  const categories = [
    {
      id: 1,
      label: "Todos",
      path: "all",
    },
    {
      id: 2,
      label: "Chaquetas",
      path: "chaquetas",
    },
    {
      id: 3,
      label: "Camperas",
      path: "camperas",
    },
    {
      id: 4,
      label: "Remeras",
      path: "remeras",
    },
    {
      id: 5,
      label: "Accesorios",
      path: "accesorios",
    },
  ];

  return (
    <nav className="navbar">
      <div className="navBar-content">

        <Link to="/" className="brand">
          <span className="brand-name">AURA</span>
        </Link>

        <div className="categories">
          {categories.map((category) => (
            <NavLink
              key={category.id}
              to={`/category/${category.path}`}
              className={({isActive}) =>
                isActive ? "category active" : "category"
              }
            >
              {category.label}
            </NavLink>
          ))}

          <NavLink
            to="/orders"
            className={({isActive}) =>
              isActive ? "category active" : "category"
            }
          >
            Órdenes
          </NavLink>
        </div>

        <Link to="/cart" className="cart-link">
          <FiShoppingCart className="cart-icon" />
          {totalItems > 0 && (
            <span className="cart-badge">{totalItems}</span>
          )}
        </Link>

      </div>
    </nav>
  );
};

export default NavBar;