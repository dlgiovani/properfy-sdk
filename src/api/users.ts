import { HttpClient } from '../utils/http-client';
import { PaginatedResponse } from '../types';

export class Users {
  constructor(private http: HttpClient) {}

  list(page?: number) {
    const params = page ? { page } : {};
    return this.http.get<PaginatedResponse<unknown>>('/access-control/user', { params });
  }

  create(data: {
    chrName: string;
    chrEmail: string;
    chrPass: string;
    fkCompany: number;
    fkAccessProfile: number;
  }) {
    return this.http.post('/access-control/user', data);
  }

  update(id: number, data: {
    chrName?: string;
    chrEmail?: string;
    chrPass?: string;
    fkAccessProfile?: number;
  }) {
    return this.http.put(`/access-control/user/${id}`, data);
  }
}
