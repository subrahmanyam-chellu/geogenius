import { Box, Card, CardContent, Typography } from '@mui/material'
import React from 'react'

const BasicDetails = ({ data, des }) => {

  return (
    <Card sx={{maxWidth:{xs:'97%', sm:'70%', md:'90%'}, boxShadow:'0px 4px 20px rgba(0, 0, 0, 0.1)', "&:hover": { boxShadow: '0px 8px 30px rgba(0, 0, 0, 0.2)' }, borderRadius:'8px' }}>
      <CardContent>
        <Typography variant='h4' sx={{ fontFamily: '-moz-initial', fontWeight: 'bold', my: 2 }}>{data?.name}</Typography>
        <Typography variant='h6' sx={{ fontFamily: '-moz-initial', my: 1, color: 'GrayText' }}>{data?.display_name}</Typography>
        <Typography variant='h6' sx={{ fontFamily: '-moz-initial', my: 1, color: 'GrayText' }}><span style={{fontWeight:'bold', color:'black'}}>Description: </span>{des?des:""}</Typography>
        <Typography variant='h6' sx={{ fontFamily: '-moz-initial', my: 1, color:'GrayText' }}><span style={{fontWeight:'bold', color:'black'}}>Category: </span> {data?.category || data?.type}</Typography>
      </CardContent>
    </Card>
  )
}

export default BasicDetails
