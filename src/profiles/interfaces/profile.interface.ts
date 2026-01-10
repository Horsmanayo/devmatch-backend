import type { UUID } from 'crypto';

export interface Profile {
  id: UUID;
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  role: string;
  location: string;
  avatar: string;
  isActive: boolean;
  skills: string[];
  createdAt: Date;
  updatedAt?: Date;
}
