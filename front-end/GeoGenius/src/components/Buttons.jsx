import React from 'react'
import {Box, Button, Icon} from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import HomeIcon from '@mui/icons-material/Home';
import { useNavigate } from 'react-router-dom';

const Buttons = () => {
    const navigate = useNavigate();
  return (
    <Box sx={{display:'flex', justifyContent:'space-between'}}>
        <Button onClick={()=>{navigate(-1)}}><Icon><ArrowBackIcon></ArrowBackIcon></Icon></Button>
        <Button onClick={()=>{navigate('/')}}><Icon><HomeIcon></HomeIcon></Icon></Button>
    </Box>
  )
}

export default Buttons
