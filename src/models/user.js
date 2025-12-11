const db = require('../config/database.js');
const { sessionCode } = require('../utils/sessionCode.js');
const { DataTypes } = db.Sequelize;

const User = db.sequelize.define('User', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    username: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    },
    sessionCode: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'session_code'
    }
});

User.beforeCreate(async (user, options) => {
    user.sessionCode = await sessionCode(User);
});

User.sync({ force: false });

module.exports = User;