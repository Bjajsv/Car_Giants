import express from 'express';
import axios from 'axios';
const carQueryRouter = express.Router();

// Get all makes
carQueryRouter.get('/makes', async (req, res) => {
  try {
    const response = await axios.get('https://www.carqueryapi.com/api/0.3/?cmd=getMakes&callback=?');
    const data = response.data;

    // Remove the JSONP wrapper (CarQuery wraps in `?({...})`)
    const json = JSON.parse(data.replace(/^\?\(/, '').replace(/\);$/, ''));

    res.json(json);
  } catch (error) {
    console.error('Error fetching makes from CarQuery:', error.message);
    res.status(500).json({ message: 'Failed to fetch makes' });
  }
});

// Get models for a specific make
carQueryRouter.get('/models/:make', async (req, res) => {
  const { make } = req.params;
  try {
    const response = await axios.get(`https://www.carqueryapi.com/api/0.3/?cmd=getModels&make=${make}&callback=?`);
    const data = response.data;
    const json = JSON.parse(data.replace(/^\?\(/, '').replace(/\);$/, ''));

    res.json(json);
  } catch (error) {
    console.error('Error fetching models:', error.message);
    res.status(500).json({ message: 'Failed to fetch models' });
  }
});

export default carQueryRouter
