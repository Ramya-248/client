// src/components/Navbar.js
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <AppBar position="static">
      <Toolbar>
        <Button color="inherit" component={Link} to="/">Home</Button>
        <Button color="inherit" component={Link} to="/orders">Orders</Button>
        <Button color="inherit" component={Link} to="/repair-services">Repair Services</Button>
        <Button color="inherit" component={Link} to="/contact-support">Contact Support</Button>
      </Toolbar>
    </AppBar>
  );
}