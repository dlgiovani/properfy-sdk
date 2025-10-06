import { AuthManager } from '../auth/auth';
import { ProperfyConfig } from '../types';
import axios from 'axios';

jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('AuthManager', () => {
  let authManager: AuthManager;
  const config: ProperfyConfig = {
    baseUrl: 'https://sandbox.properfy.com.br/api',
    email: 'test@example.com',
    password: 'password123',
  };

  beforeEach(() => {
    authManager = new AuthManager(config);
    jest.clearAllMocks();
  });

  test('should request new token when no token exists', async () => {
    const mockResponse = {
      data: {
        token: 'test-token-123',
        company: 1,
        name: 'Test User',
        email: 'test@example.com',
        avatar: 'avatar.png',
        settings: {},
        companies: [],
        admin: true,
        rules: [],
        blocked: [],
        jobs: [],
      },
    };

    mockedAxios.post.mockResolvedValueOnce(mockResponse);

    const token = await authManager.getToken();

    expect(token).toBe('test-token-123');
    expect(mockedAxios.post).toHaveBeenCalledWith(
      'https://sandbox.properfy.com.br/api/auth/token',
      {
        vrcEmail: 'test@example.com',
        vrcPass: 'password123',
      }
    );
  });

  test('should reuse existing token if not expired', async () => {
    const mockResponse = {
      data: {
        token: 'test-token-123',
        company: 1,
        name: 'Test User',
        email: 'test@example.com',
        avatar: 'avatar.png',
        settings: {},
        companies: [],
        admin: true,
        rules: [],
        blocked: [],
        jobs: [],
      },
    };

    mockedAxios.post.mockResolvedValueOnce(mockResponse);

    const token1 = await authManager.getToken();
    const token2 = await authManager.getToken();

    expect(token1).toBe(token2);
    expect(mockedAxios.post).toHaveBeenCalledTimes(1);
  });
});
