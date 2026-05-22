import { Box, Divider, Typography } from '@mui/material'
import React from 'react'
import { data, useNavigate } from 'react-router-dom'

const Suggestion = ({location, address, eLoc, click, recent}) => {

  const navigate = useNavigate();
  return (
    <Box sx={{width:{xs:'282px', sm:'342px'}, px:1, "&:active": { backgroundColor: '#fbf9f9e4' }, border:'1px solid gray', "&:hover":{cursor:'pointer'}, borderRadius:'4px'}} onClick={() => {click(location); recent(eLoc); navigate(`/details`, {state:{data: eLoc}})}} >
         <Box sx={{display:'flex', alignItems:'center', gap:'10px', mb:1, maxWidth:'100%'}}>
            {/* <Box component="img" src='src/assets/pin.svg' alt='search' sx={{ width: '24px', height: '24px' }}></Box> */}
            <Typography variant='subtitle2' sx={{color: '#302e2e', fontWeight:'bold' }}><span style={{fontSize:'24px'}}>📍</span> {location}</Typography>
         </Box>
         <Typography variant='body2' sx={{color: '#302e2e', fontFamily:'sans-serif' }}>{address?address:""}</Typography>
         <Divider />
    </Box>
  )
}

export default Suggestion

