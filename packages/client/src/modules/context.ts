class ContextModule {
  constructor(private apiUrl: string, private agentId: string, private token: string) {}

  async set(key: string, value: any) {
    const response = await fetch(`${this.apiUrl}/api/v1/context/${this.agentId}`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${this.token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ key, value }),
    });
    return response.json();
  }

  async get(key: string) {
    const response = await fetch(`${this.apiUrl}/api/v1/context/${this.agentId}?key=${key}`, {
      headers: { 'Authorization': `Bearer ${this.token}` },
    });
    return response.json();
  }
}

export default ContextModule;
