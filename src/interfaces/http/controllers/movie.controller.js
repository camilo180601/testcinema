const SyncMovies = require('../../../application/usecases/syncMovies.usecase');
const { MovieRepository } = require('../../../domain/repositories/movie.repository');


class MovieController {
    static async syncFromTmdb(req, res) {
        try {
            const { category = 'popular' } = req.query;
            const result = await SyncMovies.execute({ category });
            return res.status(201).json({ imported: result.count, category });
        } catch (e) {
            console.error(e);
            return res.status(500).json({ error: 'TMDB sync failed' });
        }
    }


    static async listByCategory(req, res) {
        try {
            const { category } = req.query;
            const movies = await MovieRepository.findByCategoryName(category);
            return res.json(movies);
        } catch (e) {
            console.error(e);
            return res.status(500).json({ error: 'Failed to list movies' });
        }
    }
}
module.exports = MovieController;