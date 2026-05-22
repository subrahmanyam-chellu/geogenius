import { Box, Typography } from '@mui/material'
import React from 'react'
import interior1 from '../assets/interior1.jpg';
import exterior1 from '../assets/exterior1.jpg';
import general1 from '../assets/general1.jpg';
import interior2 from '../assets/interior2.jpg';
import exterior2 from '../assets/exterior2.jpg';
import general2 from '../assets/general2.jpg';
import interior3 from '../assets/interior3.jpg';
import exterior3 from '../assets/exterior3.jpg';
import general3 from '../assets/general3.jpg';

const Images = () => {
  return (
    <Box sx={{width:{xs:'98%', md:'100%'}}}>
        <Typography variant='h5' sx={{fontWeight:'bold'}}> <i className="fas fa-images"></i> Photo Gallery & Categorization</Typography>
        <Typography variant='h5' sx={{fontWeight:'bold'}}>🏠 Interior images: </Typography>
        <Box>
            <Box component="img" src={interior1} alt="img" sx={{width:{xs:'250px', md:'550px'}, height:{xs:'180px', md:'300px'}, borderRadius:'16px', m:3}}/>
            <Box component="img" src={interior2} alt="img" sx={{width:{xs:'260px', md:'550px'}, height:{xs:'220px', md:'320px'}, borderRadius:'16px', m:3}}/>
            <Box component="img" src={interior3} alt="img" sx={{width:{xs:'180px', md:'350px'}, height:{xs:'90px', md:'240px'}, borderRadius:'16px', m:3}}/>
        </Box>
        <Typography variant='h5' sx={{fontWeight:'bold'}}>🌿 Exterior images: </Typography>
        <Box>
            <Box component="img" src={exterior1} alt="img" sx={{width:{xs:'240px', md:'550px'}, height:{xs:'220px', md:'280px'}, borderRadius:'16px', m:3}}/>
            <Box component="img" src={exterior2} alt="img" sx={{width:{xs:'260px', md:'450px'}, height:{xs:'220px', md:'320px'}, borderRadius:'16px', m:3}}/>
            <Box component="img" src={exterior3} alt="img" sx={{width:{xs:'240px', md:'350px'}, height:{xs:'220px', md:'320px'}, borderRadius:'16px', m:3}}/>
        </Box>
        <Typography variant='h5' sx={{fontWeight:'bold'}}>⚡ General images: </Typography>
        <Box>
            <Box component="img" src={general1} alt="img" sx={{width:{xs:'280px', md:'650px'}, height:{xs:'220px', md:'350px'}, borderRadius:'16px', m:3}}/>
            <Box component="img" src={general2} alt="img" sx={{width:{xs:'270px', md:'600px'}, height:{xs:'220px', md:'345px'}, borderRadius:'16px', m:3}}/>
            <Box component="img" src={general3} alt="img" sx={{width:{xs:'190px', md:'450px'}, height:{xs:'220px', md:'250px'}, borderRadius:'16px', m:3}}/>
        </Box>
    </Box>
  )
}

export default Images
