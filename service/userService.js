const { users } = require('../model/userModel');

function register(username, password) {
  if (users.find(u => u.username === username)) {
    return { error: 'Usuário já existe' };
  }
  const user = { username, password, favorecido: false };
  users.push(user);
  return user;
}

function login(username, password) {
  if (!username || !password) return { error: 'Usuário e senha obrigatórios' };
  const user = users.find(u => u.username === username && u.password === password);
  if (!user) return { error: 'Credenciais inválidas' };
  return user;
}

function getAll() {
  return users;
}

function setFavorecido(username) {
  const user = users.find(u => u.username === username);
  if (user) user.favorecido = true;
  return user;
}

module.exports = { register, login, getAll, setFavorecido };
