const express = require('express');
const controller = require('../controllers/contacts.controller');
const model = require('../models/contacts.model');
const validate = require('../middleware/validate');

const router = express.Router();

function methodNotAllowed(allow) {
    return (req, res) => {
        res.set('Allow', allow);

        res.status(405).json({
            error: {
                status: 405,
                message: 'Method not allowed'
            }
        });
    };
}

router.route('/')
    .get(controller.getAll)
    .post(validate(model.validate), controller.create)
    .all(methodNotAllowed('GET, HEAD, POST'));

router.route('/:id')
    .get(controller.getOne)
    .put(validate(model.validate), controller.update)
    .patch(validate(model.validate), controller.update)
    .delete(controller.remove)
    .all(methodNotAllowed('GET, HEAD, PUT, PATCH, DELETE'));

module.exports = router;