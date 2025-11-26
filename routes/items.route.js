import express from 'express';
import { getAllItems, getItemById, createItem, updateItemById, deleteItemById } from '../services/items.service.js';

export const Itemsrouter = express.Router();

Itemsrouter.get('/items', async (req, res) => {
  try {
    const items = await getAllItems();
    res.json(items);
  } catch (error) {
    console.error('Error fetching items:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

Itemsrouter.get('/items/:id', async (req, res) => {
    const {id} = req.params
  try {
    const item = await getItemById(id);
    console.log(item)
    res.json(item);
  } catch (error) {
    console.error('Error fetching items:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

Itemsrouter.post('/items', async (req, res) => {
  try {
    const item = await createItem(req.body);
    res.status(201).json(item);
  } catch (error) {
    console.error('Error creating item:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
});


Itemsrouter.put('/items/:id', async (req, res) => {
  const { id } = req.params;
  const data = req.body; // title, price, surface, etc.

  try {
    const updated = await updateItemById(id, data);

    if (updated === 0) {
      return res.status(404).json({ message: 'Item not found' });
    }

    res.json({ message: 'Item updated successfully' });

  } catch (error) {
    console.error('Error updating item:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

Itemsrouter.delete('/items/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const deleted = await deleteItemById(id);

    if (deleted === 0) {
      return res.status(404).json({ message: 'Item not found' });
    }

    res.json({ message: 'Item deleted successfully' });

  } catch (error) {
    console.error('Error deleting item:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
});


