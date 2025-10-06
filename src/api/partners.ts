import { HttpClient } from '../utils/http-client';
import { PaginatedResponse } from '../types';

export class Partners {
  constructor(private http: HttpClient) {}

  listOwners(params?: { page?: number; chrStatus?: string }) {
    return this.http.get<PaginatedResponse<unknown>>('/network/partner/owner', { params });
  }

  listRenters(params?: { page?: number; chrStatus?: string }) {
    return this.http.get<PaginatedResponse<unknown>>('/network/partner/renter', { params });
  }

  listBondsmen(params?: { page?: number; chrStatus?: string }) {
    return this.http.get<PaginatedResponse<unknown>>('/network/partner/bondsman', { params });
  }

  listProviders(params?: { page?: number; chrStatus?: string }) {
    return this.http.get<PaginatedResponse<unknown>>('/network/partner/provider', { params });
  }

  listAgents(params?: { page?: number; chrStatus?: string }) {
    return this.http.get<PaginatedResponse<unknown>>('/network/partner/agent', { params });
  }

  create(type: 'owner' | 'renter' | 'bondsman' | 'provider' | 'agent', data: unknown) {
    return this.http.post(`/network/partner/${type}`, data);
  }

  update(type: 'owner' | 'renter' | 'bondsman' | 'provider' | 'agent', id: number, data: unknown) {
    return this.http.put(`/network/partner/${type}/${id}`, data);
  }

  delete(type: 'owner' | 'renter' | 'bondsman' | 'provider' | 'agent', id: number) {
    return this.http.delete(`/network/partner/${type}/${id}`);
  }
}
