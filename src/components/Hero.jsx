import React, { useEffect, useRef } from 'react';

export default function Hero() {
  const cardRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!cardRef.current) return;
      let x = (window.innerWidth / 2 - e.clientX) / 40;
      let y = (window.innerHeight / 2 - e.clientY) / 40;
      cardRef.current.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
    };

    document.addEventListener('mousemove', handleMouseMove);
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <section className="hero">
      <div className="left">
        <h1>Breath Natural</h1>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>

        <div className="actions">
          <button className="btn">Explore</button>
          <div className="play">
            <div className="play-circle">▶</div>
            <span>Live Demo...</span>
          </div>
        </div>
      </div>

      <div className="right">
        <div className="card-wrap">
          <div className="glow"></div>

          <div className="plant-card" id="card" ref={cardRef}>
            <img className="plant" src="/buy_now_plant.png" alt="Calathea Plant" />

            <p className="label">Trendy House Plant</p>
            <h2>Calathea plant <span>›</span></h2>

            <button className="buy-btn">Buy Now</button>

            <div className="dots">
              <span className="active"></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </div>
      </div>

      <div className="testimonial">
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <img 
            src="https://randomuser.me/api/portraits/women/44.jpg" 
            alt="Alena Patel"
            style={{ width: '46px', height: '46px', borderRadius: '50%', objectFit: 'cover', border: '2px solid rgba(255,255,255,0.2)' }} 
          />
          <div>
            <strong>alena Patel</strong>
            <div style={{ color: '#FFD700', fontSize: '14px', marginTop: '4px', letterSpacing: '2px' }}>★★★★★</div>
          </div>
        </div>
        <p style={{ fontSize: '13px', marginTop: '12px', color: '#bbb', lineHeight: '1.6' }}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit...
        </p>
      </div>
    </section>
  );
}
