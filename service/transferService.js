const { users } = require('../model/userModel');
const { transfers } = require('../model/transferModel');

function transfer(from, to, amount) {
  const sender = users.find(u => u.username === from);
  const recipient = users.find(u => u.username === to);
  if (!sender || !recipient) return { error: 'Usuário remetente ou destinatário não encontrado' };
  if (recipient.favorecido || amount < 5000) {
    transfers.push({ from, to, amount, date: new Date() });
    return { success: true };
  }
  return { error: 'Transferência acima de R$ 5.000,00 só para favorecidos' };
}

module.exports = { transfer };
