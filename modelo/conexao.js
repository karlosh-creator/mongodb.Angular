const banco = require('mongoose');

banco.connect('mongodb://localhost:27017/livrarias')
  .then(() => console.log('Conectado ao MongoDB com sucesso!'))
  .catch((err) => console.error('Erro de conexão:', err));

module.exports = banco;