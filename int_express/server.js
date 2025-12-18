import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

let produtos = [
  { id: 1, nome: 'Lorem Ipsum', preco: 29.99, estoque: 100 },
  { id: 2, nome: 'Dolor Sit', preco: 49.99, estoque: 50 },
  { id: 3, nome: 'Amet Consectetur', preco: 19.99, estoque: 200 },
  { id: 4, nome: 'Adipiscing Elit', preco: 79.99, estoque: 30 },
  { id: 5, nome: 'Sed Do', preco: 39.99, estoque: 75 }
];

app.get('/produtos', (req, res) => {
  res.json(produtos);
});

app.get('/produtos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const produto = produtos.find(p => p.id === id);
  
  if (!produto) {
    return res.status(404).json({ message: 'Lorem ipsum dolor sit amet' });
  }
  
  res.json(produto);
});

app.post('/produtos', (req, res) => {
  const { nome, preco, estoque } = req.body;
  
  const novoProduto = {
    id: produtos.length > 0 ? Math.max(...produtos.map(p => p.id)) + 1 : 1,
    nome,
    preco,
    estoque
  };
  
  produtos.push(novoProduto);
  res.status(201).json(novoProduto);
});

app.put('/produtos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = produtos.findIndex(p => p.id === id);
  
  if (index === -1) {
    return res.status(404).json({ message: 'Lorem ipsum dolor sit amet' });
  }
  
  const { nome, preco, estoque } = req.body;
  
  produtos[index] = {
    id,
    nome: nome !== undefined ? nome : produtos[index].nome,
    preco: preco !== undefined ? preco : produtos[index].preco,
    estoque: estoque !== undefined ? estoque : produtos[index].estoque
  };
  
  res.json(produtos[index]);
});

app.listen(PORT, () => {
  console.log(`Lorem ipsum dolor sit amet http://localhost:${PORT}`);
});
