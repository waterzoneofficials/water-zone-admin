import api from './api';
import { API_ROUTES } from './apiRoutes';
import { User } from '../models/User';

interface ApiResponse {
  status: number;
  message: string;
}

interface VerifiedUser {
  userid: string;
  token: string;
}

interface VerifyResponse extends ApiResponse {
  data: VerifiedUser;
}

export interface UserProfile {
  userid: string;
  companyname: string;
  name: string;
  email: string;
  mobile: string;
  address: string;
  createdAt: string;
  updatedAt: string;
}

interface ProfileResponse extends ApiResponse {
  data: UserProfile;
}

export interface UpdateProfileRequest {
  name: string;
  mobile: string;
  companyname: string;
  address: string;
}

const TOKEN_KEY = 'token';
const USER_KEY = 'user';

export const authService = {
  async requestOtp(email: string): Promise<ApiResponse> {
    const { data } = await api.post<ApiResponse>(API_ROUTES.auth.login, { email });
    if (data.status !== 200) {
      throw new Error(data.message || 'Unable to send verification code.');
    }
    return data;
  },

  async verifyOtp(email: string, otp: string, rememberMe: boolean): Promise<VerifyResponse> {
    const { data } = await api.post<VerifyResponse>(API_ROUTES.auth.verify, { email, otp });
    if (data.status !== 200) {
      throw new Error(data.message || 'Unable to verify the code.');
    }
    if (!data.data?.token?.trim() || !data.data.userid?.trim()) {
      throw new Error('The verification response did not include a valid user and token.');
    }

    const user = new User(data.data.userid, email);
    const storage = rememberMe ? localStorage : sessionStorage;
    const otherStorage = rememberMe ? sessionStorage : localStorage;
    storage.setItem(TOKEN_KEY, data.data.token);
    storage.setItem(USER_KEY, JSON.stringify(user));
    otherStorage.removeItem(TOKEN_KEY);
    otherStorage.removeItem(USER_KEY);
    return data;
  },

  async getProfile(): Promise<User> {
    const { data } = await api.post<ProfileResponse>(API_ROUTES.auth.profile);
    if (data.status !== 200 || !data.data?.userid) {
      throw new Error(data.message || 'Unable to load profile.');
    }

    const profile = data.data;
    const user = new User(
      profile.userid,
      profile.email,
      profile.address,
      profile.name,
      profile.mobile,
      profile.companyname,
      profile.createdAt,
      profile.updatedAt,
    );
    const storage = localStorage.getItem(TOKEN_KEY) ? localStorage : sessionStorage;
    storage.setItem(USER_KEY, JSON.stringify(user));
    return user;
  },

  async updateProfile(profile: UpdateProfileRequest): Promise<ApiResponse> {
    const { data } = await api.post<ApiResponse>(API_ROUTES.auth.updateProfile, profile);
    if (data.status !== 200) {
      throw new Error(data.message || 'Unable to update profile.');
    }
    return data;
  },
};

export function hasAuthToken(): boolean {
  return Boolean(
    localStorage.getItem(TOKEN_KEY)?.trim() ||
    sessionStorage.getItem(TOKEN_KEY)?.trim()
  );
}

export function clearAuthSession(): void {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  sessionStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(USER_KEY);
}
