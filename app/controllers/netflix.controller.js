const db = require("../models");
const Netflix = db.netflix;
const Op = db.Sequelize.Op;

//Create
exports.create = (req, res) => {
    if (!req.body.nombre) {
        res.status(400).send({
            message: "No puede estar vacio el nombre"
        });
        return;
    }

    const netflix = {
        nombre: req.body.nombre,
        sinopsis: req.body.sinopsis,
        actores: req.body.Actores,
        duracion: req.body.Duracion,
        tipo: req.body.Tipo,
        categoria: req.body.Categoria,
        anioLanzamiento: req.body.AnioLanzamiento
    };

    Netflix.create(netflix)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Error al crear Serie/Pelicula"
            });
        });
}

//Put
exports.update = (req, res) => {
    const id = req.params.id;

    Netflix.update(req.body, {
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Catalogo actualizado exitosamente"
                });
            } else {
                res.send({
                    message: `No se puede actualizar la Serie/Pelicula de Netflix con id=${id}`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Error al actualizar la Serie/Pelicula"
            });
        });
};

//Get by id (solamente uno)
exports.findOne = (req, res) => {
    const id = req.params.id;

    Netflix.findByPk(id)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Error al recuperar la Serie/Pelicula"
            });
        });
};

//Get all (Todos los registros) por su id 
exports.findAll = (req, res) => {
    const nombre = req.query.nombre;
    var condition = nombre ? { nombre: { [Op.like]: `%${nombre}%` } } : null;

    Netflix.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Error al recuperar las Series/Peliculas"
            });
        });
};


//Delete por id (solamente uno)
exports.delete = (req, res) => {
    const id = req.params.id;

    Netflix.destroy({
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Serie/Pelicula eliminada"
                });
            } else {
                res.send({
                    message: `No se puede eliminar la Serie/Pelicula de Netflix con id=${id}`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Error al eliminar la Serie/Pelicula"
            });
        });
};