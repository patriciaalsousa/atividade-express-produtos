import React, { useState, useRef, useEffect } from 'react';

function FormularioCadastro() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [idade, setIdade] = useState('');

  const nomeInputRef = useRef(null);

  useEffect(() => {
    if (nomeInputRef.current) {
      nomeInputRef.current.focus();
    }
  }, []);

  const limparCampos = () => {
    setNome('');
    setEmail('');
    setIdade('');
    if (nomeInputRef.current) {
      nomeInputRef.current.focus();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!nome.trim() || !email.trim() || !idade.trim()) {
      alert('Lorem ipsum dolor sit amet');
      return;
    }

    alert(`Lorem ipsum:\nNome: ${nome}\nEmail: ${email}\nIdade: ${idade}`);

    limparCampos();
  };

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto', padding: '20px' }}>
      <h2>Lorem Ipsum Dolor</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label htmlFor="nome" style={{ display: 'block', marginBottom: '5px' }}>
            Nome:
          </label>
          <input
            type="text"
            id="nome"
            ref={nomeInputRef}
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label htmlFor="email" style={{ display: 'block', marginBottom: '5px' }}>
            Email:
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label htmlFor="idade" style={{ display: 'block', marginBottom: '5px' }}>
            Idade:
          </label>
          <input
            type="number"
            id="idade"
            value={idade}
            onChange={(e) => setIdade(e.target.value)}
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
          />
        </div>

        <button
          type="submit"
          style={{
            width: '100%',
            padding: '10px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '16px'
          }}
        >
          Lorem Ipsum
        </button>
      </form>
    </div>
  );
}

export default FormularioCadastro;
