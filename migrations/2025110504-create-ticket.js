'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('tickets', {
            id: { type: Sequelize.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
            screeningId: {
                type: Sequelize.INTEGER.UNSIGNED,
                allowNull: false,
                references: { model: 'screenings', key: 'id' },
                onUpdate: 'CASCADE', onDelete: 'CASCADE'
            },
            buyer: { type: Sequelize.STRING(120), allowNull: false },
            status: { type: Sequelize.ENUM('reserved', 'paid', 'cancelled'), defaultValue: 'reserved' }
        });
    },
    async down(queryInterface) {
        await queryInterface.dropTable('tickets');
    }
};