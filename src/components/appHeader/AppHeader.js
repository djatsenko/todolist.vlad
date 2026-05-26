import React, { useState } from 'react';
import { Drawer, Button, Avatar } from '@mui/material';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import DrawerList from '../drawerList/DrawerList';
import { useAuth } from '../auth/AuthContext';

import './AppHeader.css';

const AppHeader = () => {
    const [open, setOpen] = useState(false);
    const { logout } = useAuth();

    const handleDrawerOpen = () => {
        setOpen(true);
    };

    const handleDrawerClose = () => {
        setOpen(false);
    };

    const handleSignOut = () => {
        logout();
        handleDrawerClose();
    };

    return (
        <header className='app-header'>
            <div className='container'>
                <h1 className='app-title'>TodoList</h1>
                <Button className='menu-btn' onClick={handleDrawerOpen} aria-label='Open navigation'>
                    <Avatar sx={{ bgcolor: '#36b8ff', width: 42, height: 42 }}>
                        <MenuRoundedIcon sx={{ color: '#043a69' }} />
                    </Avatar>
                </Button>
                <Drawer open={open} onClose={handleDrawerClose}>
                    <DrawerList onSignOut={handleSignOut} onNavigate={handleDrawerClose} />
                </Drawer>
            </div>
        </header>
    );
};

export default AppHeader;
