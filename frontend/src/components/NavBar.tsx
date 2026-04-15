import React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';

interface NavBarProps {
  onLogout: () => void;
  children?: React.ReactNode;
}

const NavBar = ({ onLogout, children }: NavBarProps): React.ReactElement => (
  <AppBar position="static">
    <Toolbar>
      <Typography variant="h6" component="div" sx={{ flexGrow: 0, mr: 2 }}>
        🪄 Presto
      </Typography>
      <Box sx={{ flexGrow: 1 }}>{children}</Box>
      <Button
        color="inherit"
        onClick={onLogout}
        aria-label="Logout"
      >
        Logout
      </Button>
    </Toolbar>
  </AppBar>
);

export default NavBar;
