import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';

export default function ButtonAppBar() {
  //#606C38 for buttons
  return (
    <Box sx={{ maxWidth: '100%', mb: '10px' }}>
      <AppBar position="static" sx={{ maxWidth: '100%', height:'57px'}}>
        <Toolbar sx={{ backgroundColor: '#1E3F20'}}>
          <Typography sx={{fontFamily:'cursive, Roboto, sans-serif', fontSize:{xs: '1.5rem', sm: '2rem', md: '2.5rem'}, fontWeight:'bold', color:'#F4F1DE'}}>
            Ge<span style={{fontSize:'30px'}}>🌏</span>
          </Typography>
          {/* <Box component="img" src='src/assets/globe.svg' alt='text' sx={{width: { xs: 30, sm: 35, md: 45 }, height: { xs: 30, sm: 35, md: 45 }}}></Box> */}
          <Typography sx={{fontFamily:'cursive, Roboto, sans-serif', fontSize:{xs: '1.5rem', sm: '2rem', md: '2.5rem'}, fontWeight:'bold', color:'#F4F1DE'}}>
            Genius
          </Typography>
        </Toolbar>
      </AppBar>
    </Box>
  );
}
