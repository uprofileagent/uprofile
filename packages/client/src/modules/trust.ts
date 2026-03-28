class TrustModule {
  constructor(private apiUrl: string, private agentId: string, private token: string) {}

  async score(serviceName: string) {
    const response = await fetch(`${this.apiUrl}/api/v1/trust/${this.agentId}/${serviceName}`, {
      headers: { 'Authorization': `Bearer ${this.token}` },
    });
    return response.json();
  }

  async update(serviceName: string, score: number) {
    const response = await fetch(`${this.apiUrl}/api/v1/trust/${this.agentId}/${serviceName}`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${this.token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ score }),
    });
    return response.json();
  }
}

export default TrustModule;
