class AccessModule {
  constructor(private apiUrl: string, private agentId: string, private token: string) {}

  async grant(subject: string, action: string, resource: string) {
    const response = await fetch(`${this.apiUrl}/api/v1/access-grants/${this.agentId}`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${this.token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ subject, action, resource }),
    });
    return response.json();
  }

  async list() {
    const response = await fetch(`${this.apiUrl}/api/v1/access-grants/${this.agentId}`, {
      headers: { 'Authorization': `Bearer ${this.token}` },
    });
    return response.json();
  }
}

export default AccessModule;
