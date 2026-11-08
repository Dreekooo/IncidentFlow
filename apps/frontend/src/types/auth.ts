export interface User {
  id: string;
  email: string;
  role: 'ADMIN' | 'USER';
  created_at: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}