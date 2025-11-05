const { sequelize } = require('../../config/database');
const Category = require('./category.model');
const Movie = require('./movie.model');
const Screening = require('./screening.model');
const Ticket = require('./ticket.model');


// Associations
Category.hasMany(Movie, { foreignKey: 'categoryId' });
Movie.belongsTo(Category, { foreignKey: 'categoryId' });


Movie.hasMany(Screening, { foreignKey: 'movieId' });
Screening.belongsTo(Movie, { foreignKey: 'movieId' });


Screening.hasMany(Ticket, { foreignKey: 'screeningId' });
Ticket.belongsTo(Screening, { foreignKey: 'screeningId' });


module.exports = { sequelize, Category, Movie, Screening, Ticket };