import ContextModule from './modules/context';
import MemoryModule from './modules/memory';
import TrustModule from './modules/trust';
import AccessModule from './modules/access';

export interface BootstrapOptions {
  identity: string;
  apiUrl?: string;
  apiKey?: string;
}

export class UprofileClient {
  public context: ContextModule;
  public memory: MemoryModule;
  public trust: TrustModule;
  public access: AccessModule;
  private agentId: string;
  private apiUrl: string;
  private token: string;

  constructor(options: BootstrapOptions) {
    this.agentId = options.identity;
    this.apiUrl = options.apiUrl || 'http://localhost:3000';
    this.token = options.apiKey || '';

    this.context = new ContextModule(this.apiUrl, this.agentId, this.token);
    this.memory = new MemoryModule(this.apiUrl, this.agentId, this.token);
    this.trust = new TrustModule(this.apiUrl, this.agentId, this.token);
    this.access = new AccessModule(this.apiUrl, this.agentId, this.token);
  }

  static async bootstrap(options: BootstrapOptions): Promise<UprofileClient> {
    return new UprofileClient(options);
  }
}
