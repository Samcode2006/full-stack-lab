const requireAuth = (req, res, next) => {
    // Check whether user is logged in
    if (!req.session.user) {
        return res.status(401).json({
            message: "Please login first"
        });
    }
    next();
};
// Check user role
const authorizeRoles = (...allowedRoles) => {
    return (req, res, next) => {
        if (!allowedRoles.includes(req.session.user.role)) {
            return res.status(403).json({
                message: "Access denied: Insufficient permissions"
            });
        }
        next();
    };
};
module.exports = {
    requireAuth,
    authorizeRoles
}