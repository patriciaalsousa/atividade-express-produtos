import React from 'react';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <header style={{
      backgroundColor: '#282c34',
      padding: '20px',
      color: 'white'
    }}>
      <nav style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <h1 style={{ margin: 0 }}>Lorem Ipsum</h1>
        <ul style={{
          listStyle: 'none',
          display: 'flex',
          gap: '20px',
          margin: 0,
          padding: 0
        }}>
          <li>
            <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/about" style={{ color: 'white', textDecoration: 'none' }}>
              About
            </Link>
          </li>
          <li>
            <Link to="/contact" style={{ color: 'white', textDecoration: 'none' }}>
              Contact
            </Link>
          </li>
          <li>
            <Link to="/produtos" style={{ color: 'white', textDecoration: 'none' }}>
              Produtos
            </Link>
          </li>
          <li>
            <Link to="/formulario" style={{ color: 'white', textDecoration: 'none' }}>
              Formulario
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
