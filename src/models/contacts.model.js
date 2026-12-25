const fs = require('fs/promises');
const path = require('path');
const { randomUUID } = require('crypto');

const filePath = path.join(__dirname, '../../data/contacts.json');

async function readAll() {
    const data = await fs.readFile(filePath, 'utf8');
    return JSON.parse(data);
}

async function writeAll(contacts) {
    await fs.writeFile(filePath, JSON.stringify(contacts, null, 2));
}

async function findAll(group) {
    const contacts = await readAll();

    if (group !== undefined) {
        return contacts.filter(c =>
            c.group.toLowerCase() === String(group).toLowerCase()
        );
    }

    return contacts;
}

async function findById(id) {
    const contacts = await readAll();
    return contacts.find(c => c.id === id);
}

async function create(body) {
    const contacts = await readAll();
    const now = new Date().toISOString();

    const contact = {
        id: randomUUID(),
        name: body.name,
        email: body.email,
        phone: body.phone,
        group: body.group,
        createdAt: now,
        updatedAt: now
    };

    contacts.push(contact);
    await writeAll(contacts);

    return contact;
}

async function update(id, body) {
    const contacts = await readAll();
    const contact = contacts.find(c => c.id === id);

    if (!contact) return null;

    for (const field of ['name', 'email', 'phone', 'group']) {
        if (body[field] !== undefined) {
            contact[field] = body[field];
        }
    }

    contact.updatedAt = new Date().toISOString();

    await writeAll(contacts);
    return contact;
}

async function remove(id) {
    const contacts = await readAll();
    const index = contacts.findIndex(c => c.id === id);

    if (index === -1) return false;

    contacts.splice(index, 1);
    await writeAll(contacts);

    return true;
}

function validate(body, partial = false) {
    const errors = [];

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return ['Body must be an object'];
    }

    if (!partial || 'name' in body) {
        if (typeof body.name !== 'string' || !body.name.trim()) {
            errors.push('Name must be a non-empty string');
        }
    }

    if (!partial || 'email' in body) {
        if (typeof body.email !== 'string' || !body.email.includes('@')) {
            errors.push('Email must contain @');
        }
    }

    if (!partial || 'phone' in body) {
        if (typeof body.phone !== 'string' || !body.phone.trim()) {
            errors.push('Phone must be a non-empty string');
        }
    }

    if (!partial || 'group' in body) {
        if (!['family', 'friends', 'work'].includes(body.group)) {
            errors.push('Group must be family, friends or work');
        }
    }

    return errors;
}

module.exports = {
    findAll,
    findById,
    create,
    update,
    remove,
    validate
};