const { sequelize } = require('../../../config/database');
const { Screening } = require('../../../infrastructure/models');
const { TicketRepository } = require('../../domain/repositories/ticket.repository');


class BookingService {
static async reserve({ screeningId, buyer }) {
return await sequelize.transaction({ isolationLevel: 'READ COMMITTED' }, async (tx) => {
// Bloquea la fila de la función para evitar condiciones de carrera
const screening = await Screening.findByPk(screeningId, { transaction: tx, lock: tx.LOCK.UPDATE });
if (!screening) throw new Error('Screening not found');
if (screening.capacityAvailable <= 0) throw new Error('No seats available');


// Crea ticket y descuenta disponibilidad
await TicketRepository.create(tx, { screeningId, buyer });
screening.capacityAvailable = screening.capacityAvailable - 1;
await screening.save({ transaction: tx });


return { screeningId, buyer, status: 'reserved' };
});
}
}
module.exports = BookingService;