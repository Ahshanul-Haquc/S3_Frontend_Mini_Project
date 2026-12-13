// These types mirror the backend (event-tracker API) response shapes.

export type Role = 'admin' | 'user';

export interface User {
  id: number;
  name: string;
  email: string;
  role: Role;
}

export interface AuthResult {
  user: User;
  token: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface RegisterInput extends LoginInput {
  name: string;
}

export type Category = 'regular' | 'VIP';

export interface Registration {
  id: number;
  studentId: string;
  name: string;
  department: string;
  category: Category;
  paymentAmount: number;
  paymentDate: string; // YYYY-MM-DD
}

// What the client sends. paymentAmount is NOT sent: the server calculates it from category.
export type RegistrationInput = Omit<Registration, 'id' | 'paymentAmount'>;

// Backend wraps every success response as { success: true, data: ... }
export interface ApiSuccess<T> {
  success: true;
  data: T;
}

export interface ApiListSuccess<T> extends ApiSuccess<T[]> {
  count: number;
}
