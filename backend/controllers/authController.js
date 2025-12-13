const jwt = require('jsonwebtoken');
const users = []; // tableau en mémoire pour test, plus tard base de données
const SECRET = 'mysecretkey';

exports.register = (req, res) => {
  const { username, password } = req.body;
  if (users.find(u => u.username === username)) {
    return res.status(400).json({ message: 'Utilisateur déjà existant' });
  }
  users.push({ username, password });
  res.json({ message: 'Utilisateur créé !' });
};

exports.login = (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);
  if (!user) return res.status(401).json({ message: 'Identifiants invalides' });

  const token = jwt.sign({ username }, SECRET, { expiresIn: '1h' });
  res.json({ token });
};
