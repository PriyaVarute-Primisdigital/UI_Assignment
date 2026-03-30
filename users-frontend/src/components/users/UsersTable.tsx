'use client';

import React, { useMemo } from 'react';
import {
  Avatar, Box, Button, Chip, IconButton, Paper,
  Table, TableBody, TableCell, TableContainer,
  TableHead, TablePagination, TableRow, Tooltip, Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import { User } from '@/types/user';
import { useUsers } from '@/context/UsersContext';
import { usePagination } from '@/hooks/usePagination';
import { useUserModal } from '@/hooks/useUserModal';
import UserFormModal from './UserFormModal';

const getInitials = (f: string, l: string) =>
  `${f.charAt(0)}${l.charAt(0)}`.toUpperCase();

const AVATAR_PALETTE: Record<number, { bg: string; color: string }> = {
  0: { bg: '#DBEAFE', color: '#1D4ED8' },
  1: { bg: '#FCE7F3', color: '#BE185D' },
  2: { bg: '#D1FAE5', color: '#065F46' },
  3: { bg: '#FEF3C7', color: '#92400E' },
  4: { bg: '#EDE9FE', color: '#5B21B6' },
  5: { bg: '#FEE2E2', color: '#991B1B' },
  6: { bg: '#CFFAFE', color: '#155E75' },
  7: { bg: '#DCFCE7', color: '#14532D' },
};
const getAvatar = (id: number) => AVATAR_PALETTE[id % 8];

const COLUMNS = ['ID', 'Full Name', 'Email Address', 'Status', 'Actions'];

const UsersTable: React.FC = () => {
  const { users } = useUsers();
  const { page, rowsPerPage, handleChangePage, handleChangeRowsPerPage } =
    usePagination(5);
  const { open, selectedUser, openCreate, openEdit, closeModal } = useUserModal();

  const paginatedUsers: User[] = useMemo(
    () => users.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
    [users, page, rowsPerPage]
  );

  return (
    <>
      {/* ── Page Title ── */}
      <Box sx={{ mb: 3, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
        <Box>
          <Typography
            variant="h5"
            fontWeight={700}
            sx={{ color: '#0F172A', letterSpacing: '-0.02em' }}
          >
            Team Members
          </Typography>
          <Typography variant="body2" sx={{ color: '#64748B', mt: 0.5 }}>
            Manage and update your organization's users.
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={openCreate}
          sx={{
            backgroundColor: '#0F172A',
            color: 'white',
            fontWeight: 600,
            fontSize: '0.82rem',
            borderRadius: 2,
            px: 2.5,
            py: 1.1,
            textTransform: 'none',
            boxShadow: 'none',
            '&:hover': {
              backgroundColor: '#1E293B',
              boxShadow: '0 4px 16px rgba(15,23,42,0.25)',
              transform: 'translateY(-1px)',
            },
            transition: 'all 0.2s ease',
          }}
        >
          Add Member
        </Button>
      </Box>

      {/* ── Stats Row ── */}
      <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
        {[
          { label: 'Total Users', value: users.length, accent: '#6366F1' },
          { label: 'This Page', value: paginatedUsers.length, accent: '#10B981' },
          { label: 'Pages', value: Math.ceil(users.length / rowsPerPage), accent: '#F59E0B' },
        ].map((stat) => (
          <Paper
            key={stat.label}
            elevation={0}
            sx={{
              flex: 1,
              px: 3,
              py: 2,
              borderRadius: 3,
              border: '1px solid #E2E8F0',
              backgroundColor: 'white',
              display: 'flex',
              alignItems: 'center',
              gap: 2,
            }}
          >
            <Box
              sx={{
                width: 8,
                height: 36,
                borderRadius: 4,
                backgroundColor: stat.accent,
                flexShrink: 0,
              }}
            />
            <Box>
              <Typography variant="h6" fontWeight={700} color="#0F172A" lineHeight={1}>
                {stat.value}
              </Typography>
              <Typography variant="caption" color="#94A3B8">
                {stat.label}
              </Typography>
            </Box>
          </Paper>
        ))}
      </Box>

      {/* ── Main Table Card ── */}
      <Paper
        elevation={0}
        sx={{
          borderRadius: 3,
          overflow: 'hidden',
          border: '1px solid #E2E8F0',
          backgroundColor: 'white',
          boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
        }}
      >
        {/* Table toolbar */}
        <Box
          sx={{
            px: 3,
            py: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid #F1F5F9',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <PeopleAltIcon sx={{ fontSize: 18, color: '#94A3B8' }} />
            <Typography variant="body2" fontWeight={600} color="#475569">
              All Users
            </Typography>
            <Chip
              label={users.length}
              size="small"
              sx={{
                height: 20,
                fontSize: '0.68rem',
                fontWeight: 700,
                backgroundColor: '#F1F5F9',
                color: '#475569',
                borderRadius: 1,
              }}
            />
          </Box>
          <Typography variant="caption" color="#94A3B8">
            {page * rowsPerPage + 1}–{Math.min((page + 1) * rowsPerPage, users.length)} of {users.length} results
          </Typography>
        </Box>

        {/* Table */}
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: '#F8FAFC' }}>
                {COLUMNS.map((col) => (
                  <TableCell
                    key={col}
                    sx={{
                      fontWeight: 600,
                      color: '#94A3B8',
                      fontSize: '0.68rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.07em',
                      borderBottom: '1px solid #F1F5F9',
                      py: 1.5,
                      whiteSpace: 'nowrap',
                      ...(col === 'Actions' && { textAlign: 'right', pr: 3 }),
                    }}
                  >
                    {col}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>

            <TableBody>
              {paginatedUsers.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} align="center" sx={{ py: 10 }}>
                    <PeopleAltIcon sx={{ fontSize: 32, color: '#E2E8F0', display: 'block', mx: 'auto', mb: 1 }} />
                    <Typography variant="body2" color="#CBD5E1">No users found</Typography>
                  </TableCell>
                </TableRow>
              ) : (
                paginatedUsers.map((user) => {
                  const av = getAvatar(user.id);
                  return (
                    <TableRow
                      key={user.id}
                      hover
                      sx={{
                        '&:hover': { backgroundColor: '#FAFBFF !important' },
                        '&:last-child td': { border: 0 },
                        transition: 'background 0.12s',
                        cursor: 'default',
                      }}
                    >
                      {/* ID */}
                      <TableCell sx={{ width: 70 }}>
                        <Typography
                          variant="caption"
                          fontWeight={600}
                          sx={{
                            color: '#94A3B8',
                            fontFamily: 'monospace',
                            fontSize: '0.75rem',
                          }}
                        >
                          #{String(user.id).padStart(3, '0')}
                        </Typography>
                      </TableCell>

                      {/* Full Name + Avatar */}
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                          <Avatar
                            sx={{
                              width: 34,
                              height: 34,
                              fontSize: '0.72rem',
                              fontWeight: 700,
                              backgroundColor: av.bg,
                              color: av.color,
                            }}
                          >
                            {getInitials(user.first_name, user.last_name)}
                          </Avatar>
                          <Box>
                            <Typography variant="body2" fontWeight={600} color="#0F172A">
                              {user.first_name} {user.last_name}
                            </Typography>
                          </Box>
                        </Box>
                      </TableCell>

                      {/* Email */}
                      <TableCell>
                        <Typography variant="body2" color="#64748B" sx={{ fontSize: '0.82rem' }}>
                          {user.email}
                        </Typography>
                      </TableCell>

                      {/* Status badge */}
                      <TableCell>
                        <Box
                          sx={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 0.6,
                            backgroundColor: '#F0FDF4',
                            border: '1px solid #BBF7D0',
                            borderRadius: 10,
                            px: 1.2,
                            py: 0.3,
                          }}
                        >
                          <Box
                            sx={{
                              width: 6,
                              height: 6,
                              borderRadius: '50%',
                              backgroundColor: '#22C55E',
                              flexShrink: 0,
                            }}
                          />
                          <Typography variant="caption" fontWeight={600} color="#16A34A" sx={{ fontSize: '0.7rem' }}>
                            Active
                          </Typography>
                        </Box>
                      </TableCell>

                      {/* Actions */}
                      <TableCell sx={{ textAlign: 'right', pr: 3 }}>
                        <Tooltip title="Edit user" arrow placement="left">
                          <IconButton
                            size="small"
                            onClick={() => openEdit(user)}
                            sx={{
                              width: 30,
                              height: 30,
                              borderRadius: 1.5,
                              backgroundColor: '#F8FAFC',
                              border: '1px solid #E2E8F0',
                              color: '#64748B',
                              '&:hover': {
                                backgroundColor: '#0F172A',
                                borderColor: '#0F172A',
                                color: 'white',
                              },
                              transition: 'all 0.18s ease',
                            }}
                          >
                            <EditIcon sx={{ fontSize: 13 }} />
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Pagination */}
        <TablePagination
          component="div"
          count={users.length}
          page={page}
          rowsPerPage={rowsPerPage}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          rowsPerPageOptions={[5, 10, 25]}
          sx={{
            borderTop: '1px solid #F1F5F9',
            backgroundColor: '#FAFAFA',
            '.MuiTablePagination-selectLabel, .MuiTablePagination-displayedRows': {
              color: '#94A3B8',
              fontSize: '0.78rem',
            },
          }}
        />
      </Paper>

      <UserFormModal open={open} selectedUser={selectedUser} onClose={closeModal} />
    </>
  );
};

export default UsersTable;