//src/models/userRole.model.js
const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const UserRole = sequelize.define("usuario_roles", {

    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    usuario_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    rol_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    asignado_por: {
        type: DataTypes.INTEGER
    }

});

module.exports = UserRole;