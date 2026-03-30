import { useCallback, useState } from 'react';
import { User } from '@/types/user';

interface UseUserModalReturn {
  open: boolean;
  selectedUser: User | null;
  openCreate: () => void;
  openEdit: (user: User) => void;
  closeModal: () => void;
}

export const useUserModal = (): UseUserModalReturn => {
  const [open, setOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const openCreate = useCallback(() => {
    setSelectedUser(null);
    setOpen(true);
  }, []);

  const openEdit = useCallback((user: User) => {
    setSelectedUser(user);
    setOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setOpen(false);
    setSelectedUser(null);
  }, []);

  return { open, selectedUser, openCreate, openEdit, closeModal };
};