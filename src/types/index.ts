export interface ProperfyConfig {
  baseUrl: string;
  email: string;
  password: string;
  token?: string;
}

export interface AuthResponse {
  token: string;
  company: number;
  name: string;
  email: string;
  avatar: string;
  settings: Record<string, unknown>;
  companies: Company[];
  admin: boolean;
  rules: Rule[];
  blocked: unknown[];
  jobs: unknown[];
}

export interface Company {
  id: number;
  ak: number;
  chrName: string;
  chrRegisterNumber: string;
  chrEmailContact: string;
  chrStatus: string;
}

export interface Rule {
  rule: number;
  endpoint: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  current_page: number;
  total: number;
  per_page: number;
  last_page: number;
}

export * from './api';
