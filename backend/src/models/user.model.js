//src/models/user.model.js
const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const User = sequelize.define("usuarios", {

    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },

    password: {
        type: DataTypes.STRING,
        allowNull: false
    },

    nombre_completo: {
        type: DataTypes.STRING,
        allowNull: false
    },

    tienda_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    role: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: "Empleado"
    },

    mfa_secret: {
        type: DataTypes.STRING
    },

    mfa_habilitado: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },

    activo: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    },
    intentos_fallidos: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    bloqueado: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    }

});

// Método para obtener rol actual del usuario
User.prototype.getCurrentRole = async function() {
    const UserRole = require('./userRole.model');
    const Role = require('./role.model');

    const userRole = await UserRole.findOne({
        where: { usuario_id: this.id },
        include: [{ model: Role }],
        order: [['fecha_asignacion', 'DESC']]
    });

    return userRole?.Role?.nombre || this.role || 'Empleado';
};

module.exports = User;