interface Permission {
  _id: string;
  permissionName: string;
}

interface Roles {
  id: string;
  roleName: string;
  permissions: string[];
}
interface AuthUser {
  id: string;
  name: string;
  role: Roles;
}
