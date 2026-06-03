require('dotenv').config(); // Loads from .env
const oracledb = require('oracledb');

// Initialize Oracle Instant Client
oracledb.initOracleClient({ libDir: 'C:/oracle/instantclient_21_18' });

module.exports = {
  getConnection: async () => {
    return await oracledb.getConnection({
      user: process.env.ORACLE_USER,
      password: process.env.ORACLE_PASSWORD,
      connectString: process.env.ORACLE_CONNECT_STRING
    });
  }
};
