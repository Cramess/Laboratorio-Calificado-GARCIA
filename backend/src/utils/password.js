//src/utils/password.js
const bcrypt = require("bcryptjs");


// VALIDAR PASSWORD
const validatePassword = (password) => {

    const regex =
    /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    return regex.test(password);
};


// HASH PASSWORD
const hashPassword =
async (password) => {

    return await bcrypt.hash(
        password,
        10
    );
};


// COMPARE PASSWORD
const comparePassword =
async (password, hashedPassword) => {

    return await bcrypt.compare(
        password,
        hashedPassword
    );
};


module.exports = {
    validatePassword,
    hashPassword,
    comparePassword
};