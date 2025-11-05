'use strict';
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('movies', {
            id: { type: Sequelize.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
            title: { type: Sequelize.STRING(200), allowNull: false },
            description: { type: Sequelize.TEXT },
            duration: { type: Sequelize.INTEGER.UNSIGNED },
            tmdbId: { type: Sequelize.INTEGER.UNSIGNED, unique: true },
            categoryId: {
                type: Sequelize.INTEGER.UNSIGNED,
                allowNull: false,
                references: { model: 'categories', key: 'id' },
                onUpdate: 'CASCADE', onDelete: 'RESTRICT'
            }
        });
    },
    async down(queryInterface) {
        await queryInterface.dropTable('movies');
    }
};