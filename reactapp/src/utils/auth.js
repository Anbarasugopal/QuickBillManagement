export const ROLES = {
  ADMIN: 'admin',
  MANAGER: 'manager',
  EMPLOYEE: 'employee',
  VIEWER: 'viewer'
};

export const PERMISSIONS = {
  VIEW_BILLS: 'view_bills',
  CREATE_BILLS: 'create_bills',
  DELETE_BILLS: 'delete_bills',
  VIEW_CUSTOMERS: 'view_customers',
  VIEW_ANALYTICS: 'view_analytics',
  VIEW_REPORTS: 'view_reports',
  EXPORT_DATA: 'export_data'
};

export const ROLE_PERMISSIONS = {
  [ROLES.ADMIN]: [
    PERMISSIONS.VIEW_BILLS,
    PERMISSIONS.CREATE_BILLS,
    PERMISSIONS.DELETE_BILLS,
    PERMISSIONS.VIEW_CUSTOMERS,
    PERMISSIONS.VIEW_ANALYTICS,
    PERMISSIONS.VIEW_REPORTS,
    PERMISSIONS.EXPORT_DATA
  ],
  [ROLES.MANAGER]: [
    PERMISSIONS.VIEW_BILLS,
    PERMISSIONS.CREATE_BILLS,
    PERMISSIONS.VIEW_CUSTOMERS,
    PERMISSIONS.VIEW_ANALYTICS,
    PERMISSIONS.VIEW_REPORTS,
    PERMISSIONS.EXPORT_DATA
  ],
  [ROLES.EMPLOYEE]: [
    PERMISSIONS.VIEW_BILLS,
    PERMISSIONS.CREATE_BILLS
  ],
  [ROLES.VIEWER]: [
    PERMISSIONS.VIEW_BILLS,
    PERMISSIONS.VIEW_ANALYTICS
  ],
  // Uppercase mappings for created users
  'ADMIN': [
    PERMISSIONS.VIEW_BILLS,
    PERMISSIONS.CREATE_BILLS,
    PERMISSIONS.DELETE_BILLS,
    PERMISSIONS.VIEW_CUSTOMERS,
    PERMISSIONS.VIEW_ANALYTICS,
    PERMISSIONS.VIEW_REPORTS,
    PERMISSIONS.EXPORT_DATA
  ],
  'MANAGER': [
    PERMISSIONS.VIEW_BILLS,
    PERMISSIONS.CREATE_BILLS,
    PERMISSIONS.VIEW_CUSTOMERS,
    PERMISSIONS.VIEW_ANALYTICS,
    PERMISSIONS.VIEW_REPORTS,
    PERMISSIONS.EXPORT_DATA
  ],
  'EMPLOYEE': [
    PERMISSIONS.VIEW_BILLS,
    PERMISSIONS.CREATE_BILLS
  ],
  'VIEWER': [
    PERMISSIONS.VIEW_BILLS,
    PERMISSIONS.VIEW_ANALYTICS
  ]
};

export const USERS = {
  'admin': { password: 'admin123', role: ROLES.ADMIN, name: 'Admin User' },
  'manager': { password: 'manager123', role: ROLES.MANAGER, name: 'Manager User' },
  'employee': { password: 'emp123', role: ROLES.EMPLOYEE, name: 'Employee User' },
  'viewer': { password: 'view123', role: ROLES.VIEWER, name: 'Viewer User' }
};

export const authenticateUser = (username, password) => {
  const user = USERS[username];
  if (user && user.password === password) {
    return {
      username,
      role: user.role,
      name: user.name,
      permissions: ROLE_PERMISSIONS[user.role]
    };
  }
  return null;
};

export const getCurrentUser = () => {
  const userData = localStorage.getItem('currentUser');
  return userData ? JSON.parse(userData) : null;
};

export const hasPermission = (permission) => {
  const user = getCurrentUser();
  return user && user.permissions.includes(permission);
};