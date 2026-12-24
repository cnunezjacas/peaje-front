export interface AuthUser {
  id: number;
  name: string;
  username: string;
  roles?: string[];
}

export interface LoginResponse {
  access_token: string;
  refresh_token: string;
}

export interface ChangePasswordPayload {
  oldPassword: string;
  newPassword: string;
}
