import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import React from 'react'

const Footer = () => {
  return (
    <Box sx={{display:'flex', justifyContent:'center', backgroundColor:'black', height:{xs:'260px', md:'40px'}, width:'100%'}}>
        <Typography sx={{fontSize:12, color:'whitesmoke'}}>©️ GeoGenius All righsts reserverd 2026</Typography>
    </Box>
  )
}

export default Footer
