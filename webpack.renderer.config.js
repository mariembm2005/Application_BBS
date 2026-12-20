const rules = require('./webpack.rules');
const path = require('path');

module.exports = {
  module: { rules },
  
  externals: {
    'better-sqlite3': 'commonjs2 better-sqlite3', // <-- treat as external
  },
};
