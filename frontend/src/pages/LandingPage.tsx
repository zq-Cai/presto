import React from 'react';
import { useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';

const LandingPage = (): React.ReactElement => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2,
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      }}
    >
      <Typography
        variant="h2"
        component="h1"
        sx={{ color: 'white', fontWeight: 'bold', mb: 1 }}
        aria-label="Presto"
      >
        🪄 Presto
      </Typography>
      <Typography variant="h6" sx={{ color: 'rgba(255,255,255,0.85)', mb: 4, textAlign: 'center' }}>
        A lean, lightweight alternative to slides.com — revolutionary presentations made easy.
      </Typography>
      <Stack direction="row" spacing={2}>
        <Button
          variant="contained"
          size="large"
          onClick={() => navigate('/login')}
          sx={{ backgroundColor: 'white', color: '#764ba2', '&:hover': { backgroundColor: '#f0e6ff' } }}
          aria-label="Go to login"
        >
          Login
        </Button>
        <Button
          variant="outlined"
          size="large"
          onClick={() => navigate('/register')}
          sx={{ borderColor: 'white', color: 'white', '&:hover': { borderColor: '#f0e6ff' } }}
          aria-label="Go to register"
        >
          Register
        </Button>
      </Stack>
    </Box>
  );
};

export default LandingPage;
