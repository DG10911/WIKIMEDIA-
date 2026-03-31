import React from 'react';
import { Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Toolbar, Divider, Box, Typography } from '@mui/material';
import { Dashboard as DashboardIcon, Assessment as AnalyticsIcon, Folder as CampaignIcon, Group as UsersIcon, Settings as SettingsIcon } from '@mui/icons-material';
import { NavLink, useLocation } from 'react-router-dom';

const drawerWidth = 240;

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { text: 'Dashboard', icon: <DashboardIcon />, path: '/' },
    { text: 'Analytics', icon: <AnalyticsIcon />, path: '/analytics' },
    { text: 'Campaigns', icon: <CampaignIcon />, path: '/campaigns' },
    { text: 'Jury Members', icon: <UsersIcon />, path: '/jury' },
  ];

  const drawerContent = (
    <Box sx={{ overflow: 'auto', mt: 2 }}>
      <Typography variant="overline" sx={{ px: 3, color: 'text.secondary', fontWeight: 700 }}>
        Main Menu
      </Typography>
      <List>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton
              component={NavLink}
              to={item.path}
              sx={{
                px: 3,
                my: 0.5,
                borderRadius: '0 24px 24px 0',
                mr: 2,
                backgroundColor: location.pathname === item.path ? 'rgba(54, 102, 204, 0.1)' : 'transparent',
                color: location.pathname === item.path ? 'primary.main' : 'inherit',
                '&:hover': {
                  backgroundColor: 'rgba(54, 102, 204, 0.05)',
                },
                '&.active': {
                  backgroundColor: 'rgba(54, 102, 204, 0.1)',
                  color: 'primary.main',
                  '& .MuiListItemIcon-root': {
                    color: 'primary.main',
                  },
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 40, color: location.pathname === item.path ? 'primary.main' : 'inherit' }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText 
                primary={item.text} 
                primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: location.pathname === item.path ? 600 : 500 }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Divider sx={{ my: 2, mx: 2 }} />
      <Typography variant="overline" sx={{ px: 3, color: 'text.secondary', fontWeight: 700 }}>
        Support
      </Typography>
      <List>
        <ListItem disablePadding>
          <ListItemButton sx={{ px: 3, borderRadius: '0 24px 24px 0', mr: 2 }}>
            <ListItemIcon sx={{ minWidth: 40 }}><SettingsIcon /></ListItemIcon>
            <ListItemText primary="Settings" primaryTypographyProps={{ fontSize: '0.9rem' }} />
          </ListItemButton>
        </ListItem>
      </List>
    </Box>
  );

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        display: { xs: 'none', sm: 'block' },
        [`& .MuiDrawer-paper`]: { 
          width: drawerWidth, 
          boxSizing: 'border-box', 
          borderRight: (theme) => `1px solid ${theme.palette.divider}`,
          bgcolor: 'background.paper'
        },
      }}
    >
      <Toolbar />
      {drawerContent}
    </Drawer>
  );
};

export default Sidebar;
创新管理系统
