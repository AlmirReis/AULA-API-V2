const express = require('express');
const router = express.Router();
const userService = require('../service/userService');

router.post('/register', (req, res) => {
  const { username, password } = req.body;
  const result = userService.register(username, password);
  if (result.error) return res.status(400).json({ error: result.error });
  res.status(201).json(result);
});

router.post('/login', (req, res) => {
  const { username, password } = req.body;
  const result = userService.login(username, password);
  if (result.error) return res.status(401).json({ error: result.error });
  res.json(result);
});

router.get('/', (req, res) => {
  res.json(userService.getAll());
});

router.post('/favorecido', (req, res) => {
  const { username } = req.body;
  const user = userService.setFavorecido(username);
  if (!user) return res.status(404).json({ error: 'Usuário não encontrado' });
  res.json(user);
});

module.exports = router;
