class MemoryModule {
  constructor(private apiUrl: string, private agentId: string, private token: string) {}

  async add(type: string, data: any) {
    const response = await fetch(`${this.apiUrl}/api/v1/memory/${this.agentId}`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${this.token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ type, data }),
    });
    return response.json();
  }

  async list(limit: number = 50) {
    const response = await fetch(`${this.apiUrl}/api/v1/memory/${this.agentId}?limit=${limit}`, {
      headers: { 'Authorization': `Bearer ${this.token}` },
    });
    return response.json();
  }
}

export default MemoryModule;
