const { Profile } = require('./ProfileModel');
const { User } = require('./UserModel');
const { Category } = require('./CategoryModel');
const { State } = require('./StateModel');
const { New } = require('./NewModel');

// Relación User -> Profile (Un usuario tiene un perfil)
User.belongsTo(Profile, {
    foreignKey: 'perfil_id',
    as: 'perfil'
});
Profile.hasMany(User, {
    foreignKey: 'perfil_id'
});

// Relación New -> Category (Una noticia tiene una categoría)
New.belongsTo(Category, {
    foreignKey: 'categoria_id',
    as: 'categoria'
});
Category.hasMany(New, {
    foreignKey: 'categoria_id'
});

// Relación New -> State (Una noticia tiene un estado)
New.belongsTo(State, {
    foreignKey: 'estado_id',
    as: 'estado'
});
State.hasMany(New, {
    foreignKey: 'estado_id'
});

// Relación New -> User (Una noticia pertenece a un usuario)
New.belongsTo(User, {
    foreignKey: 'usuario_id',
    as: 'usuario'
});
User.hasMany(New, {
    foreignKey: 'usuario_id'
});

console.log("Relaciones de Sequelize cargadas correctamente.");