import axios, { AxiosInstance } from 'axios';
import { AuthResponse, ProperfyConfig } from '../types';

export class AuthManager {
  private config: ProperfyConfig;
  private tokenExpiryTime?: number;
  private refreshPromise?: Promise<string>;

  constructor(config: ProperfyConfig) {
    this.config = config;
  }

  async getToken(): Promise<string> {
    if (this.config.token && !this.isTokenExpired()) {
      return this.config.token;
    }

    if (this.refreshPromise) {
      return this.refreshPromise;
    }

    this.refreshPromise = this.refreshToken();

    try {
      const token = await this.refreshPromise;
      return token;
    } finally {
      this.refreshPromise = undefined;
    }
  }

  private async refreshToken(): Promise<string> {
    const response = await axios.post<AuthResponse>(
      `${this.config.baseUrl}/auth/token`,
      {
        vrcEmail: this.config.email,
        vrcPass: this.config.password,
      }
    );

    this.config.token = response.data.token;
    this.tokenExpiryTime = Date.now() + 24 * 60 * 60 * 1000;

    return response.data.token;
  }

  private isTokenExpired(): boolean {
    if (!this.tokenExpiryTime) {
      return true;
    }
    return Date.now() >= this.tokenExpiryTime;
  }

  getAuthResponse(): Promise<AuthResponse> {
    return axios.post<AuthResponse>(
      `${this.config.baseUrl}/auth/token`,
      {
        vrcEmail: this.config.email,
        vrcPass: this.config.password,
      }
    ).then(res => res.data);
  }
}
