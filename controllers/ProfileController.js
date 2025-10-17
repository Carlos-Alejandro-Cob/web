const { Profile } = require('../models/ProfileModel');
const genericController = require('./GenericController');

module.exports = genericController(Profile, {
    resourceName: 'perfil'
});