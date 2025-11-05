jest.mock('../infrastructure/models', () => ({
    Screening: { findByPk: jest.fn() }
}));
const { Screening } = require('../infrastructure/models');


const { sequelize } = require('../config/database');
jest.spyOn(sequelize, 'transaction').mockImplementation(async (opts, fn) => {
    const tx = { LOCK: { UPDATE: 'UPDATE' } };
    return fn(tx);
});


const BookingService = require('../src/application/services/booking.service');
const { TicketRepository } = require('../src/domain/repositories/ticket.repository');
jest.spyOn(TicketRepository, 'create').mockResolvedValue({ id: 1 });


describe('BookingService.reserve', () => {
    it('should decrement capacity and create ticket', async () => {
        Screening.findByPk.mockResolvedValue({
            id: 1, capacityAvailable: 3,
            save: jest.fn().mockResolvedValue(true)
        });
        const result = await BookingService.reserve({ screeningId: 1, buyer: 'John' });
        expect(result.status).toBe('reserved');
    });


    it('should throw when no capacity', async () => {
        Screening.findByPk.mockResolvedValue({ id: 1, capacityAvailable: 0, save: jest.fn() });
        await expect(BookingService.reserve({ screeningId: 1, buyer: 'John' })).rejects.toThrow('No seats available');
    });
});