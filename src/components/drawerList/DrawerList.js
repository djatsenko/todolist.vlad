import React from 'react';
import { Box, Divider, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Typography } from '@mui/material';
import LoginRoundedIcon from '@mui/icons-material/LoginRounded';
import ChecklistRoundedIcon from '@mui/icons-material/ChecklistRounded';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import { Link } from 'react-router-dom';

const menuItems = [
    { label: 'Login Page', to: '/login', icon: <LoginRoundedIcon /> },
    { label: 'Todo List', to: '/todo', icon: <ChecklistRoundedIcon /> },
];

const DrawerList = ({ onSignOut, onNavigate }) => (
    <List sx={{
        width: 280,
        background: 'linear-gradient(180deg, #e6f8ff 0%, #c8ecff 100%)',
        height: '100%',
        padding: '10px 8px',
        boxSizing: 'border-box',
    }}>
        <Box sx={{ padding: '10px 12px 14px' }}>
            <Typography sx={{ color: '#0b4f80', fontWeight: 800, letterSpacing: '1px', fontSize: '13px' }}>
                NAVIGATION
            </Typography>
        </Box>
        {menuItems.map((item) => (
            <ListItem key={item.label} disablePadding sx={{ marginBottom: '4px' }}>
                <ListItemButton
                    component={Link}
                    to={item.to}
                    onClick={onNavigate}
                    sx={{
                        borderRadius: '12px',
                        padding: '12px 12px',
                        transition: 'background-color 0.2s ease, transform 0.2s ease',
                        '&:hover': {
                            backgroundColor: 'rgba(90, 184, 235, 0.2)',
                            transform: 'translateX(2px)',
                        },
                    }}
                >
                    <ListItemIcon sx={{ minWidth: 42, color: '#14679d' }}>
                        {item.icon}
                    </ListItemIcon>
                    <ListItemText
                        primary={item.label}
                        primaryTypographyProps={{ fontWeight: 700, color: '#073e66' }}
                    />
                </ListItemButton>
            </ListItem>
        ))}
        <Divider sx={{ margin: '10px 6px', borderColor: 'rgba(20, 103, 157, 0.2)' }} />
        <ListItem disablePadding sx={{ marginBottom: '4px' }}>
            <ListItemButton
                onClick={onSignOut}
                sx={{
                    borderRadius: '12px',
                    padding: '12px 12px',
                    '&:hover': {
                        backgroundColor: 'rgba(255, 92, 92, 0.16)',
                    },
                }}
            >
                <ListItemIcon sx={{ minWidth: 42, color: '#a13838' }}>
                    <LogoutRoundedIcon />
                </ListItemIcon>
                <ListItemText
                    primary='Sign Out'
                    primaryTypographyProps={{ fontWeight: 700, color: '#7f1f1f' }}
                />
            </ListItemButton>
        </ListItem>
    </List>
);

export default DrawerList;
