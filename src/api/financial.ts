import { HttpClient } from '../utils/http-client';
import { PaginatedResponse } from '../types';

export class Financial {
  constructor(private http: HttpClient) {}

  listRevenues(params?: {
    page?: number;
    dateStart?: string;
    dateEnd?: string;
  }) {
    return this.http.get<PaginatedResponse<unknown>>('/billing/revenue', { params });
  }

  createRevenue(data: unknown) {
    return this.http.post('/billing/revenue', data);
  }

  updateRevenue(id: number, data: unknown) {
    return this.http.put(`/billing/revenue/${id}`, data);
  }

  deleteRevenue(id: number) {
    return this.http.delete(`/billing/revenue/${id}`);
  }

  listOutlays(params?: {
    page?: number;
    dateStart?: string;
    dateEnd?: string;
  }) {
    return this.http.get<PaginatedResponse<unknown>>('/billing/outlay', { params });
  }

  createOutlay(data: unknown) {
    return this.http.post('/billing/outlay', data);
  }

  updateOutlay(id: number, data: unknown) {
    return this.http.put(`/billing/outlay/${id}`, data);
  }

  deleteOutlay(id: number) {
    return this.http.delete(`/billing/outlay/${id}`);
  }

  getFinancialStatement(params: { dateStart: string; dateEnd: string }) {
    return this.http.get('/fs/edit', { params });
  }
}
