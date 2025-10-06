import { ProperfyConfig } from './types';
import { AuthManager } from './auth/auth';
import { HttpClient } from './utils/http-client';
import { AccessProfiles } from './api/access-profiles';
import { Users } from './api/users';
import { Properties } from './api/properties';
import { Contracts } from './api/contracts';
import { Maintenance } from './api/maintenance';
import { Partners } from './api/partners';
import { Financial } from './api/financial';
import { Company } from './api/company';
import { CRM } from './api/crm';

export class ProperfyClient {
  private authManager: AuthManager;
  private httpClient: HttpClient;

  public accessProfiles: AccessProfiles;
  public users: Users;
  public properties: Properties;
  public contracts: Contracts;
  public maintenance: Maintenance;
  public partners: Partners;
  public financial: Financial;
  public company: Company;
  public crm: CRM;

  constructor(config: ProperfyConfig) {
    this.authManager = new AuthManager(config);
    this.httpClient = new HttpClient(config.baseUrl, this.authManager);

    this.accessProfiles = new AccessProfiles(this.httpClient);
    this.users = new Users(this.httpClient);
    this.properties = new Properties(this.httpClient);
    this.contracts = new Contracts(this.httpClient);
    this.maintenance = new Maintenance(this.httpClient);
    this.partners = new Partners(this.httpClient);
    this.financial = new Financial(this.httpClient);
    this.company = new Company(this.httpClient);
    this.crm = new CRM(this.httpClient);
  }

  async authenticate() {
    return this.authManager.getAuthResponse();
  }
}
