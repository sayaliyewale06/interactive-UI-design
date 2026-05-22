import React from 'react';

const products = [
  { id: 1, title: 'Calathea plant', image: '/plant1.png', price: 'Rs. 309/-' },
  { id: 2, title: 'Desk plant', image: '/plant2.png', price: 'Rs. 359/-' },
  { id: 3, title: 'Calathea ai plant', image: '/plant3.png', price: 'Rs. 399/-' },
  { id: 4, title: 'Cal 874 plant', image: '/plant4.png', price: 'Rs. 259/-' },
  { id: 5, title: 'Show plant', image: '/plant5.png', price: 'Rs. 759/-' },
  { id: 6, title: 'Calat O2 plant', image: '/plant6.png', price: 'Rs. 659/-' },
];

export default function TopSelling() {
  return (
    <section style={{ display: 'flex', justifyContent: 'center', paddingBottom: '100px' }}>
      <div className="top-selling-container">
        <div className="heading-container">
          <h1 className="heading-text">Our Top Selling</h1>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <div className="product-card" key={product.id}>
              <div className="plant-image-container">
                <img src={product.image} alt={product.title} />
              </div>
              <h2 className="plant-title">{product.title}</h2>
              <p className="plant-description">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
              <div className="card-footer">
                <span className="price-tag">{product.price}</span>
                <button className="btn-add-cart" aria-label="Add to cart">
                  <svg viewBox="0 0 24 24">
                    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                    <line x1="3" y1="6" x2="21" y2="6"></line>
                    <path d="M16 10a4 4 0 0 1-8 0"></path>
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
