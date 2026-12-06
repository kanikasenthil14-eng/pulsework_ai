const errorHandler = (error, req, res, next) => {

    console.log(error.message);

    const statusCode = error.statusCode || 500;

    res.status(statusCode).json({
        success: false,
        message: error.message || "Internal server error"
    });
};

export default errorHandler;