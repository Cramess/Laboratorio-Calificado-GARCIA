// middlewares/abac.middleware.js
const Product =
require("../models/product.model");

const abacMiddleware =
(action) => {

    return async (req, res, next) => {

        try {

            const user = req.user;

            const product =
            await Product.findByPk(
                req.params.id
            );

            if(!product){

                return res.status(404).json({
                    message: "Producto no encontrado"
                });

            }

            // ADMIN
            if(user.role === "Administrador"){
                return next();
            }

            // GERENTE
            if(user.role === "Gerente"){

                if(
                    product.tienda_id !==
                    user.tienda_id
                ){

                    return res.status(403).json({
                        message:
                        "No pertenece a tu tienda"
                    });

                }

                // No puede cambiar categoria
                if(
                    req.body.categoria
                ){

                    return res.status(403).json({
                        message:
                        "No puedes modificar categoría"
                    });

                }

                return next();
            }

            // EMPLEADO
            if(user.role === "Empleado"){

                if(
                    product.tienda_id !==
                    user.tienda_id
                ){

                    return res.status(403).json({
                        message:
                        "Producto fuera de tu tienda"
                    });

                }

                // Solo stock
                const allowedFields =
                ["stock"];

                const fields =
                Object.keys(req.body);

                const valid =
                fields.every(field =>
                    allowedFields.includes(field)
                );

                if(!valid){

                    return res.status(403).json({
                        message:
                        "Solo puedes modificar stock"
                    });

                }

                return next();
            }

            // AUDITOR
            if(user.role === "Auditor"){

                return res.status(403).json({
                    message:
                    "Solo lectura"
                });

            }

            return res.status(403).json({
                message:
                "Acceso denegado"
            });

        } catch(error){

            return res.status(500).json({
                message: error.message
            });

        }
    };
};

module.exports = abacMiddleware;