export type UserRole = "STUDENT" | "ADMIN";

export interface UserProfile {
  id: string;
  email: string;
  role: UserRole;
  createdAt: Date;
}
