//crc/utils/qrcode.js
const QRCode = require("qrcode");


// GENERAR QR
const generateQRCode =
async (otpAuthUrl) => {

    return await QRCode.toDataURL(
        otpAuthUrl
    );
};


module.exports = {
    generateQRCode
};