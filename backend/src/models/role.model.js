//src/models/role.model.js
const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const Role = sequelize.define("roles", {

    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    nombre: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },

    descripcion: {
        type: DataTypes.STRING
    }

});

module.exports = Role;