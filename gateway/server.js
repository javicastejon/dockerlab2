const express = require('express');
const mongoose = require('mongoose');
const app = express();

app.use(express.json());

// La URL se pasará por variable de entorno en el compose
const MONGO_URI = process.env.MONGO_URL || 'mongodb://localhost:27017/inventario';

mongoose.connect(MONGO_URI)
  .then(() => console.log('✅ Conectado a MongoDB'))
  .catch(err => console.error('❌ Error de conexión:', err));

const Item = mongoose.model('Item', { nombre: String, cantidad: Number });

app.get('/api/stock', async (req, res) => {
  const items = await Item.find();
  res.json(items);
});

app.post('/api/stock', async (req, res) => {
  const nuevo = new Item(req.body);
  await nuevo.save();
  res.status(201).json(nuevo);
});

app.listen(3000, () => console.log('Gateway escuchando en puerto 3000'));