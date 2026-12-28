import { getAccess} from '../lib/access.js'

// Check a single permission
export const checkPermission = (resource, action) =>
    checkAnyPermission(`${resource}:${action}`);

// Check whether the user has any of the listed permissions
export const checkAnyPermission = (...names) => (req, res, next) => {

    // Check authentication
    if (!req.user) {
        return res.status(401).json({
            success: false,
            message: "Not authenticated"
        });
    }

    // Admin and super_admin bypass
    const isAdmin = req.user.roles?.some(role =>
        ["super_admin", "admin"].includes(
            typeof role === "string" ? role : role.name
        )
    );

    if (isAdmin) {
        return next();
    }

    // Normal permission check
    const access = getAccess(req.user);

    if (names.some(name => access.has(name))) {
        return next();
    }

    // Permission denied
    return res.status(403).json({
        success: false,
        message: "Access denied"
    });
};

// export {checkAnyPermission} ;