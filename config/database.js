const sequelize = require ("sequelize")

const sequelize = new Sequelize('larissa', '', '', {
    host: 'localhost',
    dialect: 'mysql'
});



module.exports = sequelize