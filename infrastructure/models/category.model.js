const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('../../config/database');


class Category extends Model { }
Category.init(
    {
        id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
        name: { type: DataTypes.STRING(50), allowNull: false, unique: true }
    },
    { sequelize, modelName: 'Category', tableName: 'categories', timestamps: false }
);
module.exports = Category;