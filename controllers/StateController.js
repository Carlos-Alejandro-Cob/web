const { State } = require('../models/StateModel');
const genericController = require('./GenericController');

module.exports = genericController(State, {
    resourceName: 'estado'
});