const { User } = require('../models/UserModel');
const { Profile } = require('../models/ProfileModel');
const genericController = require('./GenericController');

const relations = [
    { model: Profile, attributes: ['id', 'nombre'], as: 'perfil' }
];

module.exports = genericController(User, {
    include: relations,
    resourceName: 'usuario'
});