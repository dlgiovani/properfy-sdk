import { HttpClient } from '../utils/http-client';

export class Company {
  constructor(private http: HttpClient) {}

  get() {
    return this.http.get<unknown>('/settings/billing');
  }

  update(data: unknown) {
    return this.http.put('/settings/billing', data);
  }
}
