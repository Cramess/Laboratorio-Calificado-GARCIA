const User = require("../models/user.model");
const bcrypt = require("bcryptjs");


// GET USERS
const getUsers = async (req, res) => {

    try {

        const requestingRole = req.user?.role;

        const users =
        requestingRole === "Auditor"
            ? await User.findAll({
                attributes: ["id", "email", "nombre_completo", "tienda_id", "role", "activo"]
            })
            : await User.findAll();

        res.json(users);

    } catch(error){

        res.status(500).json({
            message: error.message
        });

    }
};


// GET USER BY ID
const getUserById = async (req, res) => {

    try {

        const user =
        await User.findByPk(req.params.id);

        if(!user){

            return res.status(404).json({
                message: "Usuario no encontrado"
            });

        }

        const requestingRole = req.user?.role;

        if (
            requestingRole === "Auditor" &&
            user.toJSON &&
            typeof user.toJSON === "function"
        ){

            const { password: _p, mfa_secret: _m, ...safe } =
            user.toJSON();

            return res.json(safe);

        }

        res.json(user);

    } catch(error){

        res.status(500).json({
            message: error.message
        });

    }
};


// UPDATE USER
const updateUser = async (req, res) => {

    try {

        const user =
        await User.findByPk(req.params.id);

        if(!user){

            return res.status(404).json({
                message: "Usuario no encontrado"
            });

        }

        await user.update(req.body);

        res.json({
            message: "Usuario actualizado",
            user
        });

    } catch(error){

        res.status(500).json({
            message: error.message
        });

    }
};


// DELETE USER
const deleteUser = async (req, res) => {

    try {

        const user =
        await User.findByPk(req.params.id);

        if(!user){

            return res.status(404).json({
                message: "Usuario no encontrado"
            });

        }

        await user.destroy();

        res.json({
            message: "Usuario eliminado"
        });

    } catch(error){

        res.status(500).json({
            message: error.message
        });

    }
};
// UNLOCK USER
const unlockUser = async (req, res) => {

    try {

        const user =
        await User.findByPk(req.params.id);

        if(!user){

            return res.status(404).json({

                message:
                "Usuario no encontrado"

            });

        }

        user.bloqueado = false;

        user.intentos_fallidos = 0;

        await user.save();

        res.json({

            message:
            "Usuario desbloqueado correctamente",

            user

        });

    } catch(error){

        console.error(error);

        res.status(500).json({

            message: error.message

        });

    }

};
// CREATE USER
const createUser = async (req, res) => {

    try {

        const {
            email,
            password,
            nombre_completo,
            tienda_id,
            role
        } = req.body;

        // VALIDAR CAMPOS
        if(
            !email ||
            !password ||
            !nombre_completo ||
            !tienda_id
        ){

            return res.status(400).json({

                message:
                "Todos los campos son obligatorios"

            });

        }

        // VALIDAR EMAIL
        const existingUser =
        await User.findOne({
            where: { email }
        });

        if(existingUser){

            return res.status(400).json({

                message:
                "El email ya está registrado"

            });

        }

        // HASH PASSWORD
        const hashedPassword =
        await bcrypt.hash(password, 10);

        // CREAR USUARIO
        const newUser =
        await User.create({

            email,

            password: hashedPassword,

            nombre_completo,

            tienda_id,

            role: role || "Empleado",

            intentos_fallidos: 0,

            bloqueado: false,

            activo: true,

            mfa_habilitado: false

        });

        // OCULTAR PASSWORD
        const {
            password: _,
            ...userWithoutPassword
        } = newUser.toJSON();

        res.status(201).json({

            message:
            "Usuario creado exitosamente",

            user: userWithoutPassword

        });

    } catch(error){

        res.status(500).json({
            message: error.message
        });

    }

};

module.exports = {
    getUsers,
    getUserById,
    updateUser,
    deleteUser,
    createUser,
    unlockUser
};