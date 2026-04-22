import { permissions } from "./permissions.js";

export function can(userRole, action) {
    return permissions[userRole]?.includes(action);
}