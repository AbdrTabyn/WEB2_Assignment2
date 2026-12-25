module.exports = (validate) => {
    return (req, res, next) => {
        const errors = validate(req.body, req.method === 'PATCH');

        if (errors.length > 0) {
            return res.status(400).json({
                error: {
                    status: 400,
                    message: 'Validation failed',
                    details: errors
                }
            });
        }

        next();
    };
};