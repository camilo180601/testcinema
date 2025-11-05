const { Screening, Movie } = require('../../../infrastructure/models');
const { Op } = require('sequelize');


class ScreeningRepository {
    static async create({ movieId, room, startsAt, capacity }) {
        return Screening.create({
            movieId,
            room,
            startsAt: new Date(startsAt),
            capacityTotal: capacity,
            capacityAvailable: capacity
        });
    }
    static async findByRoomAndStart(room, startsAt) {
        return Screening.findOne({ where: { room, startsAt: new Date(startsAt) } });
    }
    static async getWithMovie(id) {
        return Screening.findByPk(id, { include: Movie });
    }
}
module.exports = { ScreeningRepository };