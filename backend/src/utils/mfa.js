//src/utils/mfa.js
const speakeasy = require("speakeasy");


// GENERAR SECRET
const generateMFASecret =
(userEmail) => {

    return speakeasy.generateSecret({
        name: `TechStore (${userEmail})`
    });
};


// VERIFICAR TOKEN MFA
const verifyMFAToken =
(secret, token) => {

    return speakeasy.totp.verify({
        secret: secret,
        encoding: "base32",
        token: token
    });
};


module.exports = {
    generateMFASecret,
    verifyMFAToken
};