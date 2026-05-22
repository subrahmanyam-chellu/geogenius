import React from 'react'
import {Box, Button, Icon} from '@mui/material'
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import { useNavigate } from 'react-router-dom';

const ScrollUp = () => {
    const navigate = useNavigate();
  return (
    <Box sx={{display:'flex', justifyContent:'flex-end'}}>
        <Button onClick={()=>{window.scrollTo({ top: 0, behavior: 'smooth' })}}><Icon sx={{p:1}}><ArrowUpwardIcon></ArrowUpwardIcon></Icon></Button>
    </Box>
  )
}

export default ScrollUp
