'use client';
import React from 'react';

const ContactPage = () => {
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
      <h1>Contact Us</h1>
      <p>Phone: 0316-3949678</p>
      <p>Email: saniashafqat49@gmail.com</p>
      <p>Address:  Market Street, Islamabad</p>
    </main>
  );
};

export default ContactPage;
