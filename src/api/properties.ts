import { HttpClient } from '../utils/http-client';
import { PaginatedResponse } from '../types';

export class Properties {
  constructor(private http: HttpClient) {}

  list(params?: {
    page?: number;
    chrStatus?: string;
    chrCode?: string;
    chrAddressCity?: string;
  }) {
    return this.http.get<PaginatedResponse<unknown>>('/property/property', { params });
  }

  get(id: number) {
    return this.http.get<unknown>(`/property/property/${id}`);
  }

  create(data: unknown) {
    return this.http.post('/property/property', data);
  }

  update(id: number, data: unknown) {
    return this.http.put(`/property/property/${id}`, data);
  }

  delete(id: number) {
    return this.http.delete(`/property/property/${id}`);
  }

  getShared() {
    return this.http.get<unknown[]>('/property/shared');
  }

  listDocuments(propertyId: number) {
    return this.http.get(`/property.property/property/documents`, { params: { property: propertyId } });
  }

  addNote(propertyId: number, data: { chrNote: string }) {
    return this.http.post(`/property/note/${propertyId}`, data);
  }

  addAttachment(propertyId: number, attachmentId: number) {
    return this.http.post(`/property/attachment/${propertyId}/${attachmentId}`);
  }

  getReport(params: { dateStart: string; dateEnd: string }) {
    return this.http.get('/property/report/list', { params });
  }
}
