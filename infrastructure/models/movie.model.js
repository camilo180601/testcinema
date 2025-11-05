const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('../../config/database');


class Movie extends Model { }
Movie.init(
    {
        id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
        title: { type: DataTypes.STRING(200), allowNull: false },
        description: { type: DataTypes.TEXT, allowNull: true },
        duration: { type: DataTypes.INTEGER.UNSIGNED, allowNull: true },
        tmdbId: { type: DataTypes.INTEGER.UNSIGNED, allowNull: true, unique: true },
        categoryId: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false }
    },
    { sequelize, modelName: 'Movie', tableName: 'movies', timestamps: false }
);
module.exports = Movie;