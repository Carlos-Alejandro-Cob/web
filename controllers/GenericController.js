const { validationResult } = require('express-validator');

const genericController = (model, options = {}) => {
    const { include, resourceName } = options;
    const name = resourceName || model.name.toLowerCase();

    const get = async (request, response) => {
        try {
            const entities = await model.findAll({
                where: request.query, // Simple filtering based on query params
                ...(include && { include })
            });
            response.json(entities);
        } catch (err) {
            console.log(err);
            response.status(500).send('Error consultando los datos');
        }
    };

    const getById = async (request, response) => {
        const id = request.params.id;
        try {
            const entitie = await model.findByPk(id, {
                ...(include && { include })
            });
            if (entitie) {
                response.json(entitie);
            } else {
                response.status(404).send('Recurso no encontrado');
            }
        } catch (err) {
            response.status(500).send('Error al consultar el dato');
        }
    };

    const create = async (request, response) => {
        const errors = validationResult(request);
        if (!errors.isEmpty()) {
            return response.status(422).json({ errors: errors.mapped() });
        }
        try {
            const newEntitie = await model.create(request.body);
            response.status(201).json(newEntitie);
        } catch (err) {
            console.error(err);
            response.status(500).json({ message: `Error al crear ${name}`, error: err.message });
        }
    };

    const update = async (request, response) => {
        const errors = validationResult(request);
        if (!errors.isEmpty()) {
            return response.status(422).json({ errors: errors.mapped() });
        }
        const id = request.params.id;
        try {
            const [numRowsUpdated] = await model.update(request.body, { where: { id: id } });
            if (numRowsUpdated > 0) {
                response.status(200).send(`${numRowsUpdated} registro(s) actualizado(s)`);
            } else {
                response.status(404).send('Recurso no encontrado para actualizar');
            }
        } catch (err) {
            console.error(err);
            response.status(500).json({ message: `Error al actualizar ${name}`, error: err.message });
        }
    };

    const destroy = async (request, response) => {
        const id = request.params.id;
        try {
            const numRowsDeleted = await model.destroy({ where: { id: id } });
            response.status(200).send(`${numRowsDeleted} registro(s) eliminado(s)`);
        } catch (err) {
            console.error(err);
            response.status(500).json({ message: `Error al eliminar ${name}`, error: err.message });
        }
    };

    return { get, getById, create, update, destroy };
};

module.exports = genericController;