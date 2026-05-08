//src/routes/role.routes.js
const express = require("express");

const router = express.Router();

const {
    createRole,
    getRoles,
    updateRole,
    deleteRole,
    assignRoleToUser,
    getUserRoles,
    removeRoleFromUser
} = require("../controllers/role.controller");

const authMiddleware =
require("../middlewares/auth.middleware");

const rbacMiddleware =
require("../middlewares/rbac.middleware");


// CREATE ROLE
router.post(
    "/",
    authMiddleware,
    rbacMiddleware("Admin"),
    createRole
);


// GET ROLES
router.get(
    "/",
    authMiddleware,
    getRoles
);


// UPDATE ROLE
router.put(
    "/:id",
    authMiddleware,
    rbacMiddleware("Admin"),
    updateRole
);


// DELETE ROLE
router.delete(
    "/:id",
    authMiddleware,
    rbacMiddleware("Admin"),
    deleteRole
);

// ASSIGN ROLE TO USER
router.post(
    "/assign/:id",
    authMiddleware,
    rbacMiddleware("Administrador"),
    assignRoleToUser
);


// GET USER ROLES
router.get(
    "/user/:id",
    authMiddleware,
    getUserRoles
);


// REMOVE ROLE FROM USER
router.delete(
    "/assign/:id/:rolId",
    authMiddleware,
    rbacMiddleware("Administrador"),
    removeRoleFromUser
);

module.exports = router;