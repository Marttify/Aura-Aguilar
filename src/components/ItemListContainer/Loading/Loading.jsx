import "./loading.css";

const Loading = () => {
  return (
    <section className="section-items-container">
      <div className="section-header">
        <div className="loading-subtitle shimmer"></div>
        <div className="loading-title shimmer"></div>
      </div>

      <div className="itemlist">
        {[...Array(12)].map((_, index) => (
          <article key={index} className="loading-item">
            <div className="loading-image shimmer"></div>

            <div className="loading-content">
              <div className="loading-name shimmer"></div>

              <div className="loading-price shimmer"></div>

              <div className="loading-installments shimmer"></div>

              <div className="loading-shipping shimmer"></div>

              <div className="loading-button shimmer"></div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Loading;