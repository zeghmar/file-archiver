export interface User {
  id: number;
  username: string;
  role :string;
  isAdmin?: number; // 1 = admin, 0 = مستخدم عادي
}
