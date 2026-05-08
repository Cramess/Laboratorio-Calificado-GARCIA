// middlewares/rbac.middleware.js
const rbacMiddleware = (...allowedRoles) => {

    return (req, res, next) => {

        try {

            const userRole = req.user.role;

            if(!allowedRoles.includes(userRole)){

                return res.status(403).json({
                    message: "Acceso denegado"
                });

            }

            next();

        } catch(error){

            return res.status(500).json({
                message: error.message
            });

        }
    };
};

module.exports = rbacMiddleware;