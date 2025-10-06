import { HttpClient } from '../utils/http-client';
import { PaginatedResponse } from '../types';

export class Contracts {
  constructor(private http: HttpClient) {}

  list(params?: {
    page?: number;
    chrStatus?: string;
    chrCode?: string;
  }) {
    return this.http.get<PaginatedResponse<unknown>>('/rental/contract', { params });
  }

  get(id: number) {
    return this.http.get<unknown>(`/rental/contract/${id}`);
  }

  create(data: unknown) {
    return this.http.post('/rental/contract', data);
  }

  update(id: number, data: unknown) {
    return this.http.put(`/rental/contract/${id}`, data);
  }

  delete(id: number) {
    return this.http.delete(`/rental/contract/${id}`);
  }

  listDocuments(contractId: number) {
    return this.http.get('/rental.contract/contract/documents', { params: { contract: contractId } });
  }

  addNote(contractId: number, data: { chrNote: string }) {
    return this.http.post(`/contract/note/${contractId}`, data);
  }

  addAttachment(contractId: number, attachmentId: number) {
    return this.http.post(`/contract/attachment/${contractId}/${attachmentId}`);
  }

  getReport(params: { dateStart: string; dateEnd: string }) {
    return this.http.get('/contract/report/list', { params });
  }

  getReadjustmentList(contractId: number) {
    return this.http.get(`/contract/solvedreadjustmentlist/${contractId}`);
  }
}
