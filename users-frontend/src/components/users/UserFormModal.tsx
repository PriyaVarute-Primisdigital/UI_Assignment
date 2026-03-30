'use client';

import React, { useEffect } from 'react';
import {
    Box,
    Button,
    CircularProgress,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    IconButton,
    TextField,
    Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { User, UserFormValues } from '@/types/user';
import { useUsers } from '@/context/UsersContext';

// ─── Validation Schema ───────────────────────────────────────────────────────
const userSchema = z.object({
    first_name: z.string().min(1, 'First name is required'),
    last_name: z.string().min(1, 'Last name is required'),
    email: z
        .string()
        .min(1, 'Email is required')
        .email('Please enter a valid email address'),
});

// ─── Props ───────────────────────────────────────────────────────────────────
interface UserFormModalProps {
    open: boolean;
    selectedUser: User | null;
    onClose: () => void;
}

// ─── Component ───────────────────────────────────────────────────────────────
const UserFormModal: React.FC<UserFormModalProps> = ({
    open,
    selectedUser,
    onClose,
}) => {
    const isEdit = selectedUser !== null;
    const { addUser, updateUser } = useUsers();

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<UserFormValues>({
        resolver: zodResolver(userSchema),
        defaultValues: { first_name: '', last_name: '', email: '' },
    });

    // Pre-fill form when editing
    useEffect(() => {
        if (open) {
            reset(
                isEdit
                    ? {
                        first_name: selectedUser.first_name,
                        last_name: selectedUser.last_name,
                        email: selectedUser.email,
                    }
                    : { first_name: '', last_name: '', email: '' }
            );
        }
    }, [open, isEdit, selectedUser, reset]);

    const onSubmit = async (values: UserFormValues) => {
        if (isEdit && selectedUser) {
            updateUser(selectedUser.id, values);
        } else {
            addUser(values);
        }
        onClose();
    };

    return (
        <Dialog
            open={open}
            onClose={onClose}
            fullWidth
            maxWidth="sm"
            PaperProps={{ sx: { borderRadius: 3 } }}
        >
            {/* Title */}
            {/* Title */}
            <DialogTitle
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    pb: 1,
                    fontWeight: 700,
                }}
            >
                {isEdit ? 'Edit User' : 'Add New User'}
                <IconButton onClick={onClose} size="small">
                    <CloseIcon />
                </IconButton>
            </DialogTitle>

            {/* Form */}
            <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
                <DialogContent
                    sx={{
                        pt: 2,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 2.5,
                    }}
                >
                    <TextField
                        label="First Name"
                        fullWidth
                        required
                        {...register('first_name')}
                        error={!!errors.first_name}
                        helperText={errors.first_name?.message}
                    />
                    <TextField
                        label="Last Name"
                        fullWidth
                        required
                        {...register('last_name')}
                        error={!!errors.last_name}
                        helperText={errors.last_name?.message}
                    />
                    <TextField
                        label="Email Address"
                        type="email"
                        fullWidth
                        required
                        {...register('email')}
                        error={!!errors.email}
                        helperText={errors.email?.message}
                    />
                </DialogContent>

                {/* Actions */}
                <DialogActions sx={{ px: 3, pb: 3 }}>
                    <Button onClick={onClose} variant="outlined" color="inherit">
                        Cancel
                    </Button>
                    <Button
                        type="submit"
                        variant="contained"
                        disabled={isSubmitting}
                        startIcon={
                            isSubmitting ? <CircularProgress size={16} /> : null
                        }
                    >
                        {isEdit ? 'Save Changes' : 'Add User'}
                    </Button>
                </DialogActions>
            </Box>
        </Dialog>
    );
};

export default UserFormModal;