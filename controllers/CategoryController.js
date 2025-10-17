const { Category } = require('../models/CategoryModel');
const genericController = require('./GenericController');

module.exports = genericController(Category, {
    resourceName: 'categoría'
});