
export type Status = 'complete' | 'in-progress' | 'pending' | 'blocked';

export interface Phase {
  id: number;
  title: string;
  icon: any;
  status: string;
  progress: number;
  color: string;
  bgGradient: string;
  iconBg: string;
  items: string[];
  milestone: string;
}

export interface TabItem {
  name: string;
  status: Status;
  description?: string;
  fullContent?: string;
  version?: string;
  figmaLink?: string;
  feStatus?: Status;
  beStatus?: Status;
  intStatus?: Status;
}

export interface TabContent {
  [key: string]: TabItem[];
}

export interface Message {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}