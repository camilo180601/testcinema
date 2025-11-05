const TmdbService = require('../services/tmdb.service');
const { MovieRepository } = require('../../domain/repositories/movie.repository');


class SyncMovies {
    static async execute({ category }) {
        const movies = await TmdbService.fetchMoviesByCategory(category);
        const cat = await MovieRepository.upsertCategory(category);
        await MovieRepository.bulkUpsertMovies(cat.id, movies);
        return { count: movies.length };
    }
}
module.exports = SyncMovies;