const Crypto = require('crypto');

async function sessionCode(UserModel) {
  let code;
  let exists = true;

  while (exists) {
    code = Crypto.randomBytes(16).toString('hex');
    exists = await UserModel.findOne({ where: { session_code: code } });
  }

  return code;
}

module.exports = { sessionCode };