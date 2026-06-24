import "./itemdetailsloading.css";

function ItemDetailsLoading() {
  return (
    <section className="item-details">

      <div className="loading-back shimmer"></div>

      <div className="product-card">

        <div className="product-image">
          <div className="loading-image shimmer"></div>
        </div>

        <div className="product-info">

          <div className="loading-category shimmer"></div>

          <div className="loading-title shimmer"></div>

          <div className="loading-price shimmer"></div>

          <div className="loading-installments shimmer"></div>

          <div className="loading-stock shimmer"></div>

          <div className="loading-selectors">

            <div className="loading-select shimmer"></div>

            <div className="loading-select shimmer"></div>

          </div>

          <div className="actions">

            <div className="loading-button shimmer"></div>

            <div className="loading-button secondary shimmer"></div>

          </div>

          <div className="benefits">

            <div className="loading-benefit shimmer"></div>

            <div className="loading-benefit shimmer"></div>

            <div className="loading-benefit shimmer"></div>

          </div>

        </div>

      </div>

      <div className="product-extra-info">

        <div className="loading-accordion shimmer"></div>

        <div className="loading-accordion shimmer"></div>

        <div className="loading-accordion shimmer"></div>

        <div className="loading-accordion shimmer"></div>

      </div>

    </section>
  );
}

export default ItemDetailsLoading;