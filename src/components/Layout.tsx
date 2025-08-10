import React from 'react';
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  Container,
  Button, 
  Box,
  useTheme,
} from '@mui/material';
import { Link, useLocation } from 'react-router-dom';

interface NavLinkProps {
  to: string;
  label: string;
  current: boolean;
}

const NavLink: React.FC<NavLinkProps> = ({ to, label, current }) => {
  return (
    <Button
      component={Link}
      to={to}
      color="inherit"
      sx={{
        fontWeight: current ? '600' : '500',
        mx: 1,
        px: 3,
        py: 1,
        borderRadius: 2,
        position: 'relative',
        background: current 
          ? 'rgba(255, 255, 255, 0.15)' 
          : 'transparent',
        backdropFilter: current ? 'blur(10px)' : 'none',
        border: current 
          ? '1px solid rgba(255, 255, 255, 0.3)' 
          : '1px solid transparent',
        '&:hover': {
          background: 'rgba(255, 255, 255, 0.2)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          transform: 'translateY(-1px)',
          boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
        },
        transition: 'all 0.3s ease-in-out',
        '&::before': {
          content: '""',
          position: 'absolute',
          bottom: 0,
          left: '50%',
          width: current ? '80%' : '0%',
          height: '2px',
          background: 'rgba(255, 255, 255, 0.8)',
          transform: 'translateX(-50%)',
          transition: 'width 0.3s ease',
        },
        '&:hover::before': {
          width: '80%',
        }
      }}
    >
      {label}
    </Button>
  );
};

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  const theme = useTheme();
  
  const isPathActive = (path: string) => {
    return location.pathname === path;
  };
  
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <AppBar 
        position="static" 
        sx={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
          backdropFilter: 'blur(10px)',
        }}
      >
        <Toolbar sx={{ py: 1 }}>
          <Typography 
            variant="h5" 
            sx={{ 
              flexGrow: 1,
              fontWeight: 'bold',
              background: 'linear-gradient(45deg, #fff 30%, #f0f0f0 90%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              textShadow: '0 2px 4px rgba(0,0,0,0.3)'
            }}
          >
           Form Builder Pro
          </Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <NavLink to="/create" label="✨ Create" current={isPathActive('/create')} />
            <NavLink to="/preview" label="👀 Preview" current={isPathActive('/preview')} />
            <NavLink to="/myforms" label="📋 My Forms" current={isPathActive('/myforms')} />
          </Box>
        </Toolbar>
      </AppBar>
      
      <Box component="main" sx={{ flexGrow: 1, py: 3 }}>
        {children}
      </Box>
      
      <Box component="footer" sx={{ py: 3, bgcolor: theme.palette.grey[100] }}>
        <Container maxWidth="lg">
          <Typography variant="body2" color="text.secondary" align="center">
            Form Builder App &copy; {new Date().getFullYear()}
          </Typography>
        </Container>
      </Box>
    </Box>
  );
};
