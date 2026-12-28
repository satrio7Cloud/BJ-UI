export interface AdminUser {
  id: string;
  email: string;
  role: string;
  [key: string]: unknown;
}

export interface LoginResponse {
  status?: string;
  data?: {
    user?: AdminUser;
    admin?: AdminUser;
  };
  message?: string;
}

export interface AdminProfileResponse {
  status?: string;
  data?: AdminUser;
  message?: string;
}
