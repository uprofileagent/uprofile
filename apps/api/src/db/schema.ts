// Database schema definitions

export interface Agent {
  id: string;
  created_at: Date;
  updated_at: Date;
}

export interface Context {
  agent_id: string;
  key: string;
  value: string;
  created_at: Date;
}

export interface Memory {
  agent_id: string;
  type: string;
  data: Record<string, unknown>;
  created_at: Date;
}

export interface Trust {
  agent_id: string;
  service_name: string;
  score: number;
  updated_at: Date;
}

export interface AccessGrant {
  id: string;
  agent_id: string;
  subject: string;
  action: string;
  resource: string;
  created_at: Date;
}

export interface Activity {
  id: string;
  agent_id: string;
  action: string;
  details: Record<string, unknown>;
  created_at: Date;
}
