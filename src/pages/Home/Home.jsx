import React from "react";
import "./home.css";
import {Link} from "react-router";
import {
  FiTruck,
  FiAward,
  FiEdit3,
  FiPackage,
  FiUsers,
  FiStar,
  FiShield,
} from "react-icons/fi";
import heroChaqueta from "../../assets/products/hero-chaqueta.png";

function Home() {
  const whatsappLink = "https://wa.me/5493426281706?text=Hola,%20quiero%20solicitar%20una%20chaqueta%20personalizada.";

  return (
    <main className="home">
      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">Colección 2026</span>

          <h1>
            Chaquetas e indumentaria escolar diseñadas para representar tu curso
          </h1>

          <p>
            Creamos chaquetas, buzos y prendas personalizadas para escuelas,
            promociones y grupos estudiantiles. Diseños únicos, materiales de
            calidad y atención personalizada en cada proyecto.
          </p>

          <div className="hero-buttons">
            <Link to="/category/all" className="btn-primary">
              Ver catálogo
            </Link>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              Solicitar chaqueta personalizada
            </a>
          </div>
        </div>

        <div className="hero-image">
          <img
            src={heroChaqueta}
            alt="Chaqueta escolar personalizada"
          />
        </div>
      </section>

      <section className="categories">
        <h2>Nuestros productos</h2>

        <div className="categories-grid">
          <div className="category-card">
            <FiAward className="category-icon" />
            <h3>Chaquetas escolares</h3>
            <p>Diseños exclusivos para promociones y cursos.</p>
          </div>

          <div className="category-card">
            <FiUsers className="category-icon" />
            <h3>Buzos personalizados</h3>
            <p>Con nombres, logos y colores institucionales.</p>
          </div>

          <div className="category-card">
            <FiEdit3 className="category-icon" />
            <h3>Bordados y estampados</h3>
            <p>Personalización profesional para cada prenda.</p>
          </div>

          <div className="category-card">
            <FiPackage className="category-icon" />
            <h3>Diseños a medida</h3>
            <p>Convertimos tu idea en una prenda única.</p>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="feature">
          <FiTruck className="feature-icon" />
          <h3>Envíos a todo el país</h3>
          <p>Recibí tu pedido donde estés.</p>
        </div>

        <div className="feature">
          <FiStar className="feature-icon" />
          <h3>Diseños personalizados</h3>
          <p>Cada curso tiene una identidad única.</p>
        </div>

        <div className="feature">
          <FiShield className="feature-icon" />
          <h3>Calidad garantizada</h3>
          <p>Materiales resistentes y excelentes terminaciones.</p>
        </div>
      </section>
    </main>
  );
}

export default Home;
