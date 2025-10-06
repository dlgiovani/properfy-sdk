import { HttpClient } from '../utils/http-client';
import { PaginatedResponse } from '../types';

export class CRM {
  constructor(private http: HttpClient) {}

  listLeads(params?: { page?: number; chrStatus?: string }) {
    return this.http.get<PaginatedResponse<unknown>>('/crm/lead', { params });
  }

  getLead(id: number) {
    return this.http.get<unknown>(`/crm/lead/${id}`);
  }

  createLead(data: unknown) {
    return this.http.post('/crm/lead', data);
  }

  updateLead(id: number, data: unknown) {
    return this.http.put(`/crm/lead/${id}`, data);
  }
}
