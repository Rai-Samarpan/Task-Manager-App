const notFound = (req, res, next) => {
    const err = new Error('Page does not exist');
    err.status = 404;
    next(err);
}

export default notFound;