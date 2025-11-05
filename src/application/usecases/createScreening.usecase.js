const { ScreeningRepository } = require('../../domain/repositories/screening.repository');


class CreateScreening {
  static async execute({ movieId, room, startsAt, capacity }) {
    // Validación de duplicado por (room, startsAt)
    const exists = await ScreeningRepository.findByRoomAndStart(room, startsAt);
    if (exists) throw new Error('Duplicate screening for room at this date/time');
    return ScreeningRepository.create({ movieId, room, startsAt, capacity });
  }
}
module.exports = CreateScreening;