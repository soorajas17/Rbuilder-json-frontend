import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';

function Header() {
  return (
    <>
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static">
          <Toolbar sx={{ px: 4, py: 2 }}>
            <IconButton
              size="large"
              edge="start"
              color="inherit"
              aria-label="menu"
              sx={{ mr: 2 }}
            >
              <MenuIcon />
            </IconButton>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1,fontSize:"30px",fontWeight:"600" }}>
              <span style={{color:"orange"}}>RB</span>uilder
            </Typography>
            <Button sx={{ border: "2px solid white", borderRadius: "8px", px: 2 }} color="inherit">Login</Button>
          </Toolbar>
        </AppBar>
      </Box> 
     </>
  )
}

export default Header
