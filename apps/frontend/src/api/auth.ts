import { apiClient } from './client';
import type {
  LoginPayload,
  LoginResponse,
  ProfileResponse,
  RegisterPayload,
  User,
} from '../types/auth';

export const authApi = {
  login: async (payload: LoginPayload): Promise<LoginResponse> => {
    const response = await apiClient.post<LoginResponse>('/login', payload, {
      baseURL: 'http://localhost:8080',
    });
    return response.data;
  },

  register: async (payload: RegisterPayload): Promise<User> => {
    const response = await apiClient.post<User>('/register', payload, {
      baseURL: 'http://localhost:8080',
    });
    return response.data;
  },

  getProfile: async (): Promise<ProfileResponse> => {
    const response = await apiClient.get<ProfileResponse>('/profile');
    return response.data;
  },
};