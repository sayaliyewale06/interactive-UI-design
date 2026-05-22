import React from 'react';

export default function BestO2() {
  return (
    <section className="feature-wrapper" style={{ margin: '0 auto' }}>
      <div className="section-header">
        <h2>Our Best o2</h2>
      </div>

      <div className="feature-card">
        <div className="image-container">
          <img 
            src="/best_o2_plant_transparent.png" 
            alt="Aglaonema Plant" 
            className="plant-image" 
          />
        </div>
        
        <div className="content-container">
          <h3>We Have Small And Best O2 Plants Collection's</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.</p>
          
          <div className="interactive-row">
            <button className="explore-btn">Explore</button>
            <div className="slider-controls">
              <span className="arrow">&lt;</span>
              <span>01/04</span>
              <span className="arrow">&gt;</span>
            </div>
          </div>
        </div>
      </div>

      <div className="pagination-dots">
        <div className="dot active"></div>
        <div className="dot"></div>
        <div className="dot"></div>
      </div>
    </section>
  );
}
