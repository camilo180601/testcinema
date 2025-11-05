const { Category, Movie } = require('../../../infrastructure/models');


class MovieRepository {
    static async upsertCategory(name) {
        const [cat] = await Category.findOrCreate({ where: { name } });
        return cat;
    }
    static async bulkUpsertMovies(categoryId, movies) {
        for (const m of movies) {
            await Movie.upsert({
                tmdbId: m.id,
                title: m.title,
                description: m.overview || null,
                duration: m.runtime || null,
                categoryId
            });
        }
    }
    static async findByCategoryName(name) {
        if (!name) return Movie.findAll({ include: Category });
        const category = await Category.findOne({ where: { name } });
        if (!category) return [];
        return Movie.findAll({ where: { categoryId: category.id } });
    }
}
module.exports = { MovieRepository };