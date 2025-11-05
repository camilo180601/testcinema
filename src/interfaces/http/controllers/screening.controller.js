const CreateScreening = require('../../../application/usecases/createScreening.usecase');
const GetAvailability = require('../../../application/usecases/getAvailability.usecase');


class ScreeningController {
    static async create(req, res) {
        try {
            const payload = req.body; // { movieId, room, startsAt, capacity }
            const screening = await CreateScreening.execute(payload);
            return res.status(201).json(screening);
        } catch (e) {
            console.error(e);
            return res.status(400).json({ error: e.message || 'Failed to create screening' });
        }
    }


    static async getAvailability(req, res) {
        try {
            const { id } = req.params;
            const availability = await GetAvailability.execute({ screeningId: id });
            return res.json(availability);
        } catch (e) {
            console.error(e);
            return res.status(404).json({ error: e.message || 'Not found' });
        }
    }
}
module.exports = ScreeningController;