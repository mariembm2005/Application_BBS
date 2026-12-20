const rules = require('./webpack.rules');
const path = require('path');

module.exports = {
  entry: './src/main.js', // your main process entry
  module: {
    rules,
  },
  resolve: {
    extensions: ['.js', '.ts', '.json'],
  },
  target: 'electron-main',
 externals: {
  'better-sqlite3': 'commonjs better-sqlite3',
  electron: 'commonjs electron'
}

};
