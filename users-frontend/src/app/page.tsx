import { Box, Container } from '@mui/material';
import UsersTable from '@/components/users/UsersTable';

export default function HomePage() {
  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#F0F4F8', py: 5 }}>
      <Container maxWidth="lg">
        <UsersTable />
      </Container>
    </Box>
  );
}