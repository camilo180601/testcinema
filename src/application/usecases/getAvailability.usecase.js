const { ScreeningRepository } = require('../../domain/repositories/screening.repository');


class GetAvailability {
    static async execute({ screeningId }) {
        const screening = await ScreeningRepository.getWithMovie(screeningId);
        if (!screening) throw new Error('Screening not found');
        return {
            screeningId: screening.id,
            movie: screening.Movie?.title,
            room: screening.room,
            startsAt: screening.startsAt,
            capacityTotal: screening.capacityTotal,
            capacityAvailable: screening.capacityAvailable
        };
    }
}
module.exports = GetAvailability;