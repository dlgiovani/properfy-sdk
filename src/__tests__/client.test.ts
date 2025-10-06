import { ProperfyClient } from '../client';
import { ProperfyConfig } from '../types';

describe('ProperfyClient', () => {
  let client: ProperfyClient;
  const config: ProperfyConfig = {
    baseUrl: 'https://sandbox.properfy.com.br/api',
    email: 'test@example.com',
    password: 'password123',
  };

  beforeEach(() => {
    client = new ProperfyClient(config);
  });

  test('should instantiate client with all modules', () => {
    expect(client).toBeInstanceOf(ProperfyClient);
    expect(client.accessProfiles).toBeDefined();
    expect(client.users).toBeDefined();
    expect(client.properties).toBeDefined();
    expect(client.contracts).toBeDefined();
    expect(client.maintenance).toBeDefined();
    expect(client.partners).toBeDefined();
    expect(client.financial).toBeDefined();
    expect(client.company).toBeDefined();
    expect(client.crm).toBeDefined();
  });

  test('should have authenticate method', () => {
    expect(typeof client.authenticate).toBe('function');
  });
});
