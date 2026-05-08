const Role = require("../models/role.model");
const UserRole = require("../models/userRole.model");


// CREATE ROLE
const createRole = async (req, res) => {

    try {

        const role = await Role.create(req.body);

        res.status(201).json(role);

    } catch(error){

        res.status(500).json({
            message: error.message
        });

    }
};


// GET ROLES
const getRoles = async (req, res) => {

    try {

        const roles = await Role.findAll();

        res.json(roles);

    } catch(error){

        res.status(500).json({
            message: error.message
        });

    }
};


// UPDATE ROLE
const updateRole = async (req, res) => {

    try {

        const role =
        await Role.findByPk(req.params.id);

        if(!role){

            return res.status(404).json({
                message: "Rol no encontrado"
            });

        }

        await role.update(req.body);

        res.json({
            message: "Rol actualizado",
            role
        });

    } catch(error){

        res.status(500).json({
            message: error.message
        });

    }
};


// DELETE ROLE
const deleteRole = async (req, res) => {

    try {

        const role =
        await Role.findByPk(req.params.id);

        if(!role){

            return res.status(404).json({
                message: "Rol no encontrado"
            });

        }

        // Verificar si el rol tiene usuarios asignados
        const UserRole = require("../models/userRole.model");
        const userRolesCount = await UserRole.count({
            where: { rol_id: role.id }
        });

        if(userRolesCount > 0){

            return res.status(400).json({
                message: "No se puede eliminar rol con usuarios asignados"
            });

        }

        await role.destroy();

        res.json({
            message: "Rol eliminado"
        });

    } catch(error){

        res.status(500).json({
            message: error.message
        });

    }
};


// ASSIGN ROLE TO USER
const assignRoleToUser = async (req, res) => {

    try {

        const { rol_id } = req.body;
        const usuario_id = req.params.id;
        const asignado_por = req.user.id;

        // Verificar que el rol existe
        const role = await Role.findByPk(rol_id);
        if (!role) {
            return res.status(404).json({
                message: "Rol no encontrado"
            });
        }

        // Verificar que el usuario existe
        const User = require("../models/user.model");
        const user = await User.findByPk(usuario_id);
        if (!user) {
            return res.status(404).json({
                message: "Usuario no encontrado"
            });
        }

        // Crear asignación de rol
        const userRole = await UserRole.create({
            usuario_id,
            rol_id,
            asignado_por
        });

        res.status(201).json({
            message: "Rol asignado correctamente",
            userRole
        });

    } catch(error){

        res.status(500).json({
            message: error.message
        });

    }
};


// GET USER ROLES
const getUserRoles = async (req, res) => {

    try {

        const usuario_id = parseInt(req.params.id, 10);

        if (Number.isNaN(usuario_id)) {
            return res.status(400).json({
                message: "ID de usuario inválido"
            });
        }

        const userRoles = await UserRole.findAll({
            where: { usuario_id },
            attributes: ["id", "usuario_id", "rol_id", "asignado_por"],
            order: [["id", "DESC"]]
        });

        res.json(userRoles);

    } catch(error){

        res.status(500).json({
            message: error.message
        });

    }
};


// REMOVE ROLE FROM USER
const removeRoleFromUser = async (req, res) => {

    try {

        const usuario_id = req.params.id;
        const rol_id = req.params.rolId;

        const userRole = await UserRole.findOne({
            where: { usuario_id, rol_id }
        });

        if (!userRole) {
            return res.status(404).json({
                message: "Asignación de rol no encontrada"
            });
        }

        await userRole.destroy();

        res.json({
            message: "Rol removido del usuario"
        });

    } catch(error){

        res.status(500).json({
            message: error.message
        });

    }
};


module.exports = {
    createRole,
    getRoles,
    updateRole,
    deleteRole,
    assignRoleToUser,
    getUserRoles,
    removeRoleFromUser
};