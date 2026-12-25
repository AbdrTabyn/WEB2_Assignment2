const model = require('../models/contacts.model');

function notFound(res) {
    return res.status(404).json({
        error: {
            status: 404,
            message: 'Contact not found'
        }
    });
}

async function getAll(req, res) {
    const contacts = await model.findAll(req.query.group);

    res.json({
        count: contacts.length,
        data: contacts
    });
}

async function getOne(req, res) {
    const contact = await model.findById(req.params.id);

    if (!contact) return notFound(res);
    res.json({ data: contact });
}

async function create(req, res) {
    const contact = await model.create(req.body);

    res.set('Location', `/api/contacts/${contact.id}`);
    res.status(201).json({ data: contact });
}

async function update(req, res) {
    const contact = await model.update(req.params.id, req.body);

    if (!contact) return notFound(res);
    res.json({ data: contact });
}

async function remove(req, res) {
    const deleted = await model.remove(req.params.id);

    if (!deleted) return notFound(res);
    res.status(204).end();
}

module.exports = {
    getAll,
    getOne,
    create,
    update,
    remove
};