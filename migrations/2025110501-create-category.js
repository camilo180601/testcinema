'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('categories', {
            id: { type: Sequelize.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
            name: { type: Sequelize.STRING(50), allowNull: false, unique: true }
        });
    },
    async down(queryInterface) {
        await queryInterface.dropTable('categories');
    }
};