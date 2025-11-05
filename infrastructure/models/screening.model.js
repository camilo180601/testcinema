const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('../../config/database');


class Screening extends Model { }
Screening.init(
    {
        id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
        movieId: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
        room: { type: DataTypes.STRING(20), allowNull: false },
        startsAt: { type: DataTypes.DATE, allowNull: false },
        capacityTotal: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
        capacityAvailable: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false }
    },
    {
        sequelize,
        modelName: 'Screening',
        tableName: 'screenings',
        timestamps: false,
        indexes: [
            { unique: true, fields: ['room', 'startsAt'] }
        ]
    }
);
module.exports = Screening;