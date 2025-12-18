import React, { useState, useEffect } from 'react';

function Produtos() {
  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [produtoSelecionado, setProdutoSelecionado] = useState(null);

  useEffect(() => {
    fetch('http://localhost:3000/produtos')
      .then(response => response.json())
      .then(data => {
        setProdutos(data);
        setLoading(false);
      })
      .catch(err => {
        setError('Lorem ipsum dolor sit amet');
        setLoading(false);
      });
  }, []);

  const verDetalhes = (id) => {
    fetch(`http://localhost:3000/produtos/${id}`)
      .then(response => response.json())
      .then(data => setProdutoSelecionado(data))
      .catch(err => console.error(err));
  };

  if (loading) {
    return <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
      <h2>Lorem ipsum...</h2>
    </div>;
  }

  if (error) {
    return <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
      <h2>{error}</h2>
    </div>;
  }

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      <h1>Lorem Ipsum Produtos</h1>
      
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: '20px',
        marginTop: '30px'
      }}>
        {produtos.map(produto => (
          <div 
            key={produto.id}
            style={{
              border: '1px solid #ddd',
              borderRadius: '8px',
              padding: '20px',
              backgroundColor: '#f9f9f9',
              cursor: 'pointer',
              transition: 'transform 0.2s',
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
            onClick={() => verDetalhes(produto.id)}
          >
            <h3 style={{ margin: '0 0 10px 0', color: '#282c34' }}>{produto.nome}</h3>
            <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#007bff', margin: '10px 0' }}>
              R$ {produto.preco.toFixed(2)}
            </p>
            <p style={{ color: '#666', margin: '5px 0' }}>
              Estoque: {produto.estoque} unidades
            </p>
            <button style={{
              marginTop: '10px',
              padding: '8px 16px',
              backgroundColor: '#282c34',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}>
              Lorem Ipsum
            </button>
          </div>
        ))}
      </div>

      {produtoSelecionado && (
        <div style={{
          position: 'fixed',
          top: '0',
          left: '0',
          right: '0',
          bottom: '0',
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000
        }}
        onClick={() => setProdutoSelecionado(null)}
        >
          <div style={{
            backgroundColor: 'white',
            padding: '30px',
            borderRadius: '8px',
            maxWidth: '500px',
            width: '90%'
          }}
          onClick={(e) => e.stopPropagation()}
          >
            <h2>{produtoSelecionado.nome}</h2>
            <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#007bff' }}>
              R$ {produtoSelecionado.preco.toFixed(2)}
            </p>
            <p><strong>ID:</strong> {produtoSelecionado.id}</p>
            <p><strong>Estoque:</strong> {produtoSelecionado.estoque} unidades</p>
            <p style={{ marginTop: '20px', color: '#666' }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod 
              tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <button 
              onClick={() => setProdutoSelecionado(null)}
              style={{
                marginTop: '20px',
                padding: '10px 20px',
                backgroundColor: '#282c34',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                width: '100%'
              }}
            >
              Fechar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Produtos;
