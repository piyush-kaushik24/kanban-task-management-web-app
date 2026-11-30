export type FormError = {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
};

export type AuthUser = {
  id: number;
  username: string;
};
