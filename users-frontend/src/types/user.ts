export interface User {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
}

export type CreateUserDto = Omit<User, 'id'>;
export type UpdateUserDto = Partial<CreateUserDto>;

export interface UserFormValues {
  first_name: string;
  last_name: string;
  email: string;
}