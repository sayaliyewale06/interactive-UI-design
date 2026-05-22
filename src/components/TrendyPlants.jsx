import React from 'react';

export default function TrendyPlants() {
  return (
    <section style={{ display: 'flex', justifyContent: 'center', paddingBottom: '100px' }}>
      <div className="trendy-ui-container">
        <h2 className="heading">Our Trendy plants</h2>

        <div className="trendy-card card-left-plant">
          <div className="plant-img-wrapper position-left">
            <img 
              src="/small_decs_plant.png" 
              style={{ height: '100%', filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.6))' }} 
              alt="Plant 1" 
            />
          </div>
          
          <div className="card-content">
            <h3>For Small Decs Ai Plat</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
            <div className="price">Rs. 599/-</div>
            <div className="action-container">
              <button className="btn-explore">Explore</button>
              <button className="btn-cart">
                <svg viewBox="0 0 24 24">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <path d="M16 10a4 4 0 0 1-8 0"></path>
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className="trendy-card card-right-plant">
          <div className="card-content">
            <h3>For Fresh Decs Ai Plat</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
            <div className="price">Rs. 579/-</div>
            <div className="action-container">
              <button className="btn-explore">Explore</button>
              <button className="btn-cart">
                <svg viewBox="0 0 24 24">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <path d="M16 10a4 4 0 0 1-8 0"></path>
                </svg>
              </button>
            </div>
          </div>

          <div className="plant-img-wrapper position-right">
            <img 
              src="/fresh_decs_plant.png" 
              style={{ height: '100%', filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.6))' }} 
              alt="Plant 2" 
            />
          </div>
        </div>
      </div>
    </section>
  );
}
