const axios = require('axios');


const TMDB_BASE_URL = process.env.TMDB_BASE_URL || 'https://api.themoviedb.org/3';
const TMDB_API_KEY = process.env.TMDB_API_KEY;


class TmdbService {
    static async fetchMoviesByCategory(category = 'popular') {
        if (!TMDB_API_KEY) throw new Error('Missing TMDB_API_KEY');
        const url = `${TMDB_BASE_URL}/movie/${category}?api_key=${TMDB_API_KEY}&language=es-ES&page=1`;
        const { data } = await axios.get(url);
        return data.results || [];
    }
}
module.exports = TmdbService;