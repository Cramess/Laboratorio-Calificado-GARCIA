const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const speakeasy = require("speakeasy");
const QRCode = require("qrcode");

const User = require("../models/user.model");


// REGISTER
const register = async (req, res) => {

    try {

        const {
            email,
            password,
            nombre_completo,
            tienda_id
        } = req.body;

        const existingUser = await User.findOne({
            where: { email }
        });

        if(existingUser){

            return res.status(400).json({
                message: "Usuario ya existe"
            });

        }

        const hashedPassword =
        await bcrypt.hash(password, 10);

        const user = await User.create({
            email,
            password: hashedPassword,
            nombre_completo,
            tienda_id,
            role: "Empleado",
            activo: true,
            mfa_habilitado: false
        });
        res.status(201).json({

            message: "Usuario registrado",

            user

        });


    } catch(error){
        console.error(error);
        res.status(500).json({
            message: error.message
        });
        
    }

};


// LOGIN
const login = async (req, res) => {

    try {

        const { email, password } = req.body;

        const user = await User.findOne({
            where: { email }
        });

        // USUARIO NO EXISTE
        if(!user){

            return res.status(404).json({
                message: "Usuario no encontrado"
            });

        }

        // CUENTA BLOQUEADA
        if(user.bloqueado){

            return res.status(403).json({

                message:
                "Cuenta bloqueada por demasiados intentos fallidos"

            });

        }

        const validPassword =
        await bcrypt.compare(
            password,
            user.password
        );

        // PASSWORD INCORRECTA
        if(!validPassword){

            user.intentos_fallidos += 1;

            // BLOQUEAR AL LLEGAR A 5
            if(user.intentos_fallidos >= 5){

                user.bloqueado = true;

            }

            await user.save();

            return res.status(401).json({

                message:
                `Contraseña incorrecta (${user.intentos_fallidos}/5)`

            });

        }

        // RESETEAR INTENTOS
        user.intentos_fallidos = 0;

        await user.save();

        // MFA
        if (!user.mfa_habilitado || !user.mfa_secret) {

            return res.json({

                message: "Configurar MFA",

                userId: user.id,

                setupRequired: true

            });

        }

        res.json({

            message: "Ingrese código MFA",

            userId: user.id

        });

    } catch(error){

        res.status(500).json({
            message: error.message
        });

    }

};

// VERIFY MFA
const verifyMFA = async (req, res) => {

    try {

        const { userId, token } = req.body;

        const user = await User.findByPk(userId);

        const verified =
        speakeasy.totp.verify({
            secret: user.mfa_secret,
            encoding: "base32",
            token
        });

        if(!verified){

            return res.status(401).json({
                message: "Código MFA inválido"
            });

        }

        // Mark MFA as enabled for this user
        user.mfa_habilitado = true;
        await user.save();

        const jwtToken = jwt.sign({
            id: user.id,
            email: user.email,
            role: user.role,
            tienda_id: user.tienda_id
        }, process.env.JWT_SECRET, {
            expiresIn: "1h"});

        res.json({
            token: jwtToken
        });

    } catch(error){

        res.status(500).json({
            message: error.message
        });

    }
};


// SETUP MFA
const setupMFA = async (req, res) => {

    try {

        const user =
        await User.findByPk(req.params.id);
        const secret =
        speakeasy.generateSecret();
        
        const otpauth_url =
        `otpauth://totp/TechStore:${encodeURIComponent(user.email)}?secret=${secret.base32}&issuer=TechStore`;

        


        user.mfa_secret =
        secret.base32;

        await user.save();


        // GENERAR QR BASE64
        console.log(otpauth_url);
        const qrCode =
        await QRCode.toDataURL(
            otpauth_url
        );


        res.json({

            secret: secret.base32,

            qrCode

        });

    } catch(error){

        res.status(500).json({

            message: error.message

        });

    }

};
module.exports = {

    register,

    login,

    verifyMFA,

    setupMFA

};