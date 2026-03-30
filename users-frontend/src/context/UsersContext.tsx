'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';
import { INITIAL_USERS } from '@/lib/data';
import { CreateUserDto, UpdateUserDto, User } from '@/types/user';

interface UsersContextValue {
  users: User[];
  addUser: (dto: CreateUserDto) => void;
  updateUser: (id: number, dto: UpdateUserDto) => void;
}

const UsersContext = createContext<UsersContextValue | undefined>(undefined);

export const UsersProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);

  const addUser = useCallback((dto: CreateUserDto) => {
    setUsers((prev) => {
      const nextId = prev.length > 0
        ? Math.max(...prev.map((u) => u.id)) + 1
        : 1;
      return [...prev, { id: nextId, ...dto }];
    });
  }, []);

  const updateUser = useCallback((id: number, dto: UpdateUserDto) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, ...dto } : u))
    );
  }, []);

  const value = useMemo(
    () => ({ users, addUser, updateUser }),
    [users, addUser, updateUser]
  );

  return (
    <UsersContext.Provider value={value}>
      {children}
    </UsersContext.Provider>
  );
};

export const useUsers = (): UsersContextValue => {
  const ctx = useContext(UsersContext);
  if (!ctx) throw new Error('useUsers must be used within UsersProvider');
  return ctx;
};