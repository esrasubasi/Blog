const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('Blogum', 'sa', '12345', {
    host: '127.0.0.1',
    port: 59117, 
    dialect: 'mssql',
    dialectOptions: {
        options: {
            encrypt: true, 
            trustServerCertificate: true 
        }
    }
});

module.exports = sequelize;
