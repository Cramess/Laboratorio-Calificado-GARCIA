//src/routes/user.routes.js
const express = require("express");

const router = express.Router();

const {
    getUsers,
    getUserById,
    updateUser,
    deleteUser,
    createUser,
    unlockUser
} = require("../controllers/user.controller");

const authMiddleware =
require("../middlewares/auth.middleware");

const rbacMiddleware =
require("../middlewares/rbac.middleware");


// CREATE USER
router.post(
    "/",
    authMiddleware,
    rbacMiddleware("Administrador"),
    createUser
);

// GET USERS (Administrador puede gestionar; Auditor solo lectura)
router.get(
    "/",
    authMiddleware,
    rbacMiddleware("Administrador", "Auditor"),
    getUsers
);


// GET USER BY ID
router.get(
    "/:id",
    authMiddleware,
    rbacMiddleware("Administrador", "Auditor"),
    getUserById
);


// UPDATE USER
router.put(
    "/:id",
    authMiddleware,
    rbacMiddleware("Administrador"),
    updateUser
);
// UNLOCK USER
router.put(
    "/:id/unlock",
    authMiddleware,
    rbacMiddleware("Administrador"),
    unlockUser
);

// DELETE USER
router.delete(
    "/:id",
    authMiddleware,
    rbacMiddleware("Administrador"),
    deleteUser
);


module.exports = router;