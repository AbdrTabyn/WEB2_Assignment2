module.exports = (req, res, next) => {
    const start = Date.now();

    res.on('finish', () => {
        const time = Date.now() - start;

        console.log(
            `[${new Date().toISOString()}] ${req.id.slice(0, 8)} ${req.method} ${req.originalUrl} ${res.statusCode} - ${time}ms`
        );
    });

    next();
};