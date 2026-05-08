//src/utils/jwt.js
const jwt = require("jsonwebtoken");


// GENERAR TOKEN
const generateToken = (user) => {

    return jwt.sign(
        {
            id: user.id,
            email: user.email,
            role: user.role,
            tienda_id: user.tienda_id
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "1h"
        }
    );
};


// VERIFICAR TOKEN
const verifyToken = (token) => {

    return jwt.verify(
        token,
        process.env.JWT_SECRET
    );
};


module.exports = {
    generateToken,
    verifyToken
};