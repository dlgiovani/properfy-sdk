import { HttpClient } from '../utils/http-client';
import { PaginatedResponse } from '../types';

export class AccessProfiles {
  constructor(private http: HttpClient) {}

  list(page?: number) {
    const params = page ? { page } : {};
    return this.http.get<PaginatedResponse<unknown>>('/access-control/access-profile', { params });
  }

  create(data: { chrAlias: string; rules: Array<{ endpoint: string; rule: number }> }) {
    return this.http.post('/access-control/access-profile', data);
  }

  update(id: number, data: { chrAlias: string; rules: Array<{ endpoint: string; rule: number }> }) {
    return this.http.put(`/access-control/access-profile/${id}`, data);
  }
}
