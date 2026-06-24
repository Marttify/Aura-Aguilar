import "./footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div>
          <h3>Aura Chaquetas</h3>

          <p>
            Indumentaria escolar, chaquetas, camperas y prendas de calidad
            para acompañar cada etapa del año lectivo.
          </p>
        </div>

        <div>
          <h4>Productos</h4>

          <ul>
            <li>Chaquetas escolares</li>
            <li>Camperas</li>
            <li>Buzos</li>
            <li>Uniformes escolares</li>
          </ul>
        </div>

        <div>
          <h4>Categorías</h4>

          <ul>
            <li>Primaria</li>
            <li>Secundaria</li>
            <li>Jardín</li>
            <li>Temporada invierno</li>
          </ul>
        </div>

        <div>
          <h4>Contacto</h4>

          <ul>
            <li>WhatsApp</li>
            <li>Instagram</li>
            <li>Email</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-copyright">
          © 2026 Aura Chaquetas e Indumentaria Escolar. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
};

export default Footer;