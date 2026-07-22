const bcrypt = require('bcrypt');
const saltRound = 10;

async function getHashed(password) {
    let hashed = await bcrypt.hash(password, saltRound);
    return hashed;
}

module.exports = { getHashed };