'use client';
import React from 'react';

const AboutPage = () => {
  const style = {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    padding: '20px',
    boxSizing: 'border-box',
    textAlign: 'center',
  };

  return (
    <main style={style}>
      <h1>About Our General Store</h1>
      <p>
        Since 2000, our general store has proudly served the community by providing fresh products, household goods,
        and exceptional customer care. We aim to make shopping easy and affordable for everyone.
      </p>
      <p>
        Our store features a wide range of items including groceries, stationery, cleaning supplies, and much more.
        We value trust and long-term relationships with our customers.
      </p>
    </main>
  );
};

export default AboutPage;
