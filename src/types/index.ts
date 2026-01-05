export type Role = 'admin' | 'manager' | 'user';

export type Permission = 'read' | 'manage';

export interface User {
  id: string;
  name: string;
  role: Role;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

export interface RouteConfig {
  path: string;
  element: JSX.Element;
  permission?: Permission;
  resource?: string;
}