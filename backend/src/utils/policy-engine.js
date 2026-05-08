//src/utils/policy-engine.js
const canUpdateProduct =
(user, product, updates) => {

    // ADMIN
    if(user.role === "Admin"){
        return true;
    }

    // GERENTE
    if(user.role === "Gerente"){

        if(
            user.tienda_id !==
            product.tienda_id
        ){
            return false;
        }

        // No modificar categoria
        if(
            updates.includes("categoria")
        ){
            return false;
        }

        return true;
    }

    // EMPLEADO
    if(user.role === "Empleado"){

        if(
            user.tienda_id !==
            product.tienda_id
        ){
            return false;
        }

        // Solo stock
        const allowedFields =
        ["stock"];

        return updates.every(
            field =>
            allowedFields.includes(field)
        );
    }

    // AUDITOR
    if(user.role === "Auditor"){
        return false;
    }

    return false;
};


// DELETE PRODUCT
const canDeleteProduct =
(user, product) => {

    // ADMIN
    if(user.role === "Admin"){
        return true;
    }

    // GERENTE
    if(user.role === "Gerente"){

        return (
            user.tienda_id ===
            product.tienda_id &&
            !product.es_premium
        );
    }

    return false;
};


module.exports = {
    canUpdateProduct,
    canDeleteProduct
};