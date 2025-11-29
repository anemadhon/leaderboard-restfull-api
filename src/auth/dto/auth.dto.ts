import type { Role } from '@prisma/client';

export class LoginDto {
  username: string;
  password: string;
}

export class RegisterDto {
  username: string;
  password: string;
}

export class AuthResponseDto {
  access_token: string;
  user: {
    id: number;
    username: string;
    role: Role;
  };
}
