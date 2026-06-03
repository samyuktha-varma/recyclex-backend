const oracledb = require('oracledb');
require('dotenv').config();

const db = {
  getConnection: async () => {
    return await oracledb.getConnection({
      user: process.env.ORACLE_USER,
password: process.env.ORACLE_PASSWORD,
connectString: process.env.ORACLE_CONNECT_STRING

    });
  }
};

module.exports = db;
