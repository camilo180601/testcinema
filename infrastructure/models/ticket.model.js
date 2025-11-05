const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('../../config/database');


class Ticket extends Model { }
Ticket.init(
    {
        id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
        screeningId: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
        buyer: { type: DataTypes.STRING(120), allowNull: false },
        status: { type: DataTypes.ENUM('reserved', 'paid', 'cancelled'), defaultValue: 'reserved' }
    },
    { sequelize, modelName: 'Ticket', tableName: 'tickets', timestamps: false }
);
module.exports = Ticket;