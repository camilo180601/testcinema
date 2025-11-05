'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('screenings', {
            id: { type: Sequelize.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
            movieId: {
                type: Sequelize.INTEGER.UNSIGNED,
                allowNull: false,
                references: { model: 'movies', key: 'id' },
                onUpdate: 'CASCADE', onDelete: 'RESTRICT'
            },
            room: { type: Sequelize.STRING(20), allowNull: false },
            startsAt: { type: Sequelize.DATE, allowNull: false },
            capacityTotal: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false },
            capacityAvailable: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false }
        });
        await queryInterface.addIndex('screenings', ['room', 'startsAt'], { unique: true, name: 'uniq_room_datetime' });
    },
    async down(queryInterface) {
        await queryInterface.removeIndex('screenings', 'uniq_room_datetime');
        await queryInterface.dropTable('screenings');
    }
};