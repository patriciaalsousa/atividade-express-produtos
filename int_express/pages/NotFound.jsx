import React from 'react';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div style={{ 
      maxWidth: '1200px', 
      margin: '0 auto', 
      textAlign: 'center',
      padding: '50px 20px'
    }}>
      <h1 style={{ fontSize: '72px', margin: '0' }}>404</h1>
      <h2>Lorem Ipsum Dolor</h2>
      <p>
        Sed ut perspiciatis unde omnis iste natus error sit voluptatem.
      </p>
      <Link 
        to="/" 
        style={{
          display: 'inline-block',
          marginTop: '20px',
          padding: '10px 20px',
          backgroundColor: '#282c34',
          color: 'white',
          textDecoration: 'none',
          borderRadius: '5px'
        }}
      >
        Lorem Home
      </Link>
    </div>
  );
}

export default NotFound;
