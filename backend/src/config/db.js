// src/config/db.js

const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        dialect: "postgres",
        logging: false
    }
);

const connectDB = async () => {

    try {

        await sequelize.authenticate();
        console.log("Base de datos conectada");

        // Sync all models with database
        await sequelize.sync({ force: false });
        console.log("Tablas sincronizadas");

    } catch (error) {

        console.error("Error de conexión:", error);

    }
};

module.exports = {
    sequelize,
    connectDB
};