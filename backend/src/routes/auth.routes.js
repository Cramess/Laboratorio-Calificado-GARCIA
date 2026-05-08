// src/routes/auth.routes.js
const express = require("express");

const router = express.Router();

const {
    register,
    login,
    verifyMFA,
    setupMFA
} = require("../controllers/auth.controller");


// REGISTER
router.post(
    "/register",
    register
);


// LOGIN
router.post(
    "/login",
    login
);


// VERIFY MFA
router.post(
    "/verify-mfa",
    verifyMFA
);


// SETUP GOOGLE AUTHENTICATOR
router.get(
    "/setup-mfa/:id",
    setupMFA
);


module.exports = router;