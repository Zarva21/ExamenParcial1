module.exports = (sequelize, Sequelize) => {
const Netflix = sequelize.define("netflix", {
    nombre: {
      type: Sequelize.STRING
    },
    sinopsis: {
      type: Sequelize.STRING
    },
    Actores: {
      type: Sequelize.STRING
    },
     
    Duracion: {
        type: Sequelize.INTEGER
    },
    Tipo: {
        type: Sequelize.STRING
    },
    Categoria: {
        type: Sequelize.STRING
    },
    AnioLanzamiento: {
        type: Sequelize.STRING
    }

    });
    return Netflix;
};