const errorMiddleware = (err, req, res, next) => {
try {
let error = { ...err };
error.message = err.message;
console.error(error);

//Mongoose bad ObjectId
if (err.name === "CastError" && err.kind === "ObjectId") {
    error = new Error(`Resource not found`);
    error.status = 404;
}

//Mongoose duplicate key
if (err.code === 11000) {
    error = new Error(`Duplicate field value entered`);
    error.status = 400;
}

//Mongoose validation error
if (err.name === "ValidationError") {
    const message = Object.values(err.errors).map(val => val.message);
    error = new Error(message.join(". "));
    error.status = 400;
}

res.status(error.status || 500).json({
    success: false,
    error: error.message || "Server Error"
});

} catch (error) {
    next(error);
    
}
    };
    
    export default errorMiddleware;