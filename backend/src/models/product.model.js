//src/models/product.model.js
const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const Product = sequelize.define("productos", {

    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    nombre: {
        type: DataTypes.STRING,
        allowNull: false
    },

    descripcion: {
        type: DataTypes.STRING
    },

    precio: {
        type: DataTypes.FLOAT,
        allowNull: false
    },

    stock: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },

    categoria: {
        type: DataTypes.STRING
    },

    tienda_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    es_premium: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },

    creado_por: {
        type: DataTypes.INTEGER
    }

});

module.exports = Product;