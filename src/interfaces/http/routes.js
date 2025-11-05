const { Router } = require('express');
const HealthController = require('./controllers/health.controller');
const MovieController = require('./controllers/movie.controller');
const ScreeningController = require('./controllers/screening.controller');
const TicketController = require('./controllers/ticket.controller');


const router = Router();


router.get('/health', HealthController.health);


// TMDB sync & movies
router.post('/movies/sync', MovieController.syncFromTmdb); // ?category=popular|top_rated|upcoming
router.get('/movies', MovieController.listByCategory); // ?category=popular


// screenings
router.post('/screenings', ScreeningController.create);
router.get('/screenings/:id/availability', ScreeningController.getAvailability);


// reservations
router.post('/screenings/:id/reservations', TicketController.reserve);


module.exports = router;