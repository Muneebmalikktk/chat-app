const cors = require('cors');

let corsOptions = {
  origin: '*',
  optionsSuccessStatus: 200,
  methods: ['GET', 'POST', 'DELETE', 'PUT']
};

module.exports = cors(corsOptions);