const BookingService = require('../services/booking.service');


class ReserveTicket {
    static async execute({ screeningId, buyer }) {
        if (!buyer) throw new Error('buyer is required');
        return BookingService.reserve({ screeningId, buyer });
    }
}
module.exports = ReserveTicket;