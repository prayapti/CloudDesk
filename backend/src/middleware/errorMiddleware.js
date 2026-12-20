const errorHandler = (err, req, res, next) => {

    // Mongoose validation error
    if (err.name === 'ValidationError') {
        const messages = Object.values(err.errors)
            .map(error => error.message);

        return res.status(400).json({
            message: messages.join(', ')
        });
    }

    // Invalid MongoDB ID
    if (err.name === 'CastError') {
        return res.status(400).json({
            message: 'Invalid ticket ID or field value'
        });
    }

    // Invalid JSON request
    if (err.type === 'entity.parse.failed') {
        return res.status(400).json({
            message: 'Invalid JSON request'
        });
    }

    // Unexpected server error
   console.error('Server error:', err.name);
    return res.status(500).json({
        message: 'Internal server error'
    });
};

module.exports = errorHandler;