import { HttpClient } from '../utils/http-client';
import { PaginatedResponse } from '../types';

export class Maintenance {
  constructor(private http: HttpClient) {}

  list(params?: {
    page?: number;
    chrStatus?: string;
  }) {
    return this.http.get<PaginatedResponse<unknown>>('/property.maintenance/maintenance', { params });
  }

  get(id: number) {
    return this.http.get<unknown>(`/property.maintenance/maintenance/${id}`);
  }

  create(data: unknown) {
    return this.http.post('/property.maintenance/maintenance', data);
  }

  update(id: number, data: unknown) {
    return this.http.put(`/property.maintenance/maintenance/${id}`, data);
  }

  listDocuments(maintenanceId: number) {
    return this.http.get('/property.maintenance/maintenance/documents', { params: { maintenance: maintenanceId } });
  }

  addNote(maintenanceId: number, data: { chrNote: string }) {
    return this.http.post(`/maintenance/note/${maintenanceId}`, data);
  }

  addAttachment(maintenanceId: number, attachmentId: number) {
    return this.http.post(`/maintenance/attachment/${maintenanceId}/${attachmentId}`);
  }
}
