const { Category, Movie } = require('../infrastructure/models');


describe('Models shape', () => {
    it('Category has name unique', () => {
        expect(Category.rawAttributes.name.unique).toBeTruthy();
    });
    it('Movie has foreign key categoryId', () => {
        expect(Movie.rawAttributes.categoryId).toBeDefined();
    });
});