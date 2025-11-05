const { Ticket } = require('../../../infrastructure/models');


class TicketRepository {
    static async create(tx, { screeningId, buyer }) {
        return Ticket.create({ screeningId, buyer, status: 'reserved' }, { transaction: tx });
    }
}
module.exports = { TicketRepository };