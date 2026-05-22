import { Box, Typography } from '@mui/material'
import React from 'react'
import map from '../assets/worldmap.jpg';

const Map = () => {
  return (
    <Box sx={{padding: { xs: '25px', sm: '50px' }, background:'linear-gradient(180deg, #fad8d8 0%, #625353 100%)'}}>
        <Box sx={{display:'flex', flexDirection:{xs:'column', md:'row'}, alignItems:'flex-start', gap:4}}>
            <Box component="img" src={map} alt="World Map" sx={{ width: '100%', height: 'auto', objectFit:'contain', borderRadius:'4px' }} ></Box>
            <Box sx={{py:{xs:'25px', sm:'50px'}, display:'flex', flexDirection:'column', gap:2}}>
                <Typography variant='h4'sx={{fontWeight:'bold', fontFamily:'-moz-initial'}}>Navigate Smarter Using GeoGenius</Typography>
                <Typography variant='h6' sx={{color:'#434141', fontFamily:'-moz-initial'}}>GeoGenius, in collaboration with Mappls, delivers powerful geospatial intelligence built on India’s most advanced indigenous mapping platform. Together, they enable smarter cities, secure data sovereignty, and AI‑driven location solutions tailored for India’s future. Over  50+ million mapped locations.
                    India and neighboring nations, with global geocoding support for 238 countries.
                    Categories includes Restaurants, cafes, and food outlets Shopping malls and retail stores Parks, temples, and entertainment venues Banks, government offices, and educational institutes Beauty parlors, healthcare facilities, and more
                </Typography>
            </Box>
        </Box>
    </Box>
  )
}

export default Map
