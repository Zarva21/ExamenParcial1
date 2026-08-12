module.exports = app => {
    const netflix = require("../controllers/netflix.controller.js");
    const { verifyToken } = require("../middlewares/authJwt.js");
    var router = require("express").Router();

    
    router.post("/crear/", [verifyToken], netflix.create);
    router.put("/actualizar/:id", [verifyToken], netflix.update);
    router.get("/get/:id", netflix.findOne);
    router.get("/getall/", netflix.findAll);
    router.delete("/eliminar/:id", [verifyToken], netflix.delete);

    app.use("/api/netflix", router);
};