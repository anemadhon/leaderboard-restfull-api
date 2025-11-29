import type { Role } from '@prisma/client';
import { Role as PrismaRole } from '@prisma/client';

export const UserRole = PrismaRole;
export type UserRole = Role;

export interface User {
  id: number;
  username: string;
  password: string;
  role: Role;
  createdAt: Date;
}

export interface UserWithoutPassword {
  id: number;
  username: string;
  role: Role;
  createdAt: Date;
}