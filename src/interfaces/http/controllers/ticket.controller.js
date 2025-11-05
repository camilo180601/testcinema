const ReserveTicket = require('../../../application/usecases/reserveTicket.usecase');


class TicketController {
    static async reserve(req, res) {
        try {
            const { id } = req.params; // screeningId
            const { buyer } = req.body;
            const ticket = await ReserveTicket.execute({ screeningId: id, buyer });
            return res.status(201).json(ticket);
        } catch (e) {
            console.error(e);
            return res.status(400).json({ error: e.message || 'Reservation failed' });
        }
    }
}
module.exports = TicketController;