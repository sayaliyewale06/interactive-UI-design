import React from 'react';

const reviews = [
  {
    id: 1,
    name: 'Maxn Raval',
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,',
  },
  {
    id: 2,
    name: 'venely k',
    image: 'https://randomuser.me/api/portraits/women/44.jpg',
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,',
  },
  {
    id: 3,
    name: 'Lii thakur',
    image: 'https://randomuser.me/api/portraits/men/46.jpg',
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,',
  },
];

export default function CustomerReview() {
  return (
    <section style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
      <div className="section-header">
        <h2>Customer Review</h2>
      </div>

      <div className="reviews-container">
        {reviews.map((review) => (
          <div className="review-card" key={review.id}>
            <div className="profile-container">
              <img src={review.image} alt={review.name} className="avatar" />
              <div className="profile-info">
                <h4>{review.name}</h4>
                <div className="stars">★★★★★</div>
              </div>
            </div>
            <p className="review-text">{review.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
