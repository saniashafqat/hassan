'use client';
import React from 'react';

const HomePage = () => {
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

  const imageStyle = {
    width: '300px',
    margin: '10px',
    borderRadius: '8px',
  };

  return (
    <main style={style}>
      <h1>Welcome to Our General Store</h1>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px' }}>
        <img src="/store1.jpg" alt="Store Front" style={imageStyle} />
        <img src="/store2.jpg" alt="Store Interior" style={imageStyle} />
      </div>
      <p>Your one-stop shop for groceries and household essentials with friendly service.</p>
    </main>
  );
};

export default HomePage;
