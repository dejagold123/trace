export interface Memory {
  id: string;
  userId: string;
  title: string;
  url: string;
  source?: string;
  content: string;
  summary?: string;
  entities?: string[];
  topics?: string[];
  capturedAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface Project {
  id: string;
  userId: string;
  name: string;
  description?: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface SearchResult extends Memory {
  similarity?: number;
}

export interface FootprintScan {
  id: string;
  userId: string;
  searchIdentifiers: string[];
  status: string;
  totalFindings: number;
  riskScore?: number;
  createdAt: string;
  updatedAt: string;
  completedAt?: string;
}

export interface FootprintFinding {
  id: string;
  scanId: string;
  category: string;
  title: string;
  description?: string;
  url?: string;
  source: string;
  matchConfidence?: string;
  riskLevel: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  email: string;
  username: string;
}
