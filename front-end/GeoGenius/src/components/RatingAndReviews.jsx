import { Box, Card, CardContent, Typography } from '@mui/material'
import React from 'react'

const RatingAndReviews = ({ data }) => {
  return (
    <Box sx={{width:{xs:'98%', sm:'70%', md:'50%'}, gap:2, boxShadow:'0px 4px 20px rgba(0, 0, 0, 0.1)', "&:hover": { boxShadow: '0px 8px 30px rgba(0, 0, 0, 0.2)' }, borderRadius:'8px' }}>
      <Card>
        <CardContent>
          <Typography variant='h5' sx={{ fontFamily: '-moz-initial', fontWeight: 'bold', my: 2 }}><span style={{color:'black'}}>Average rating: </span> {data?.ratings.average_rating}⭐</Typography>
          <Typography variant='h6' sx={{ fontFamily: '-moz-initial', my: 1, fontWeight:'bold', color: 'GrayText' }}><span style={{color:'black'}}>Total ratings: </span>{data?.ratings.total_ratings}</Typography>
          <Typography variant='h6' sx={{ fontFamily: '-moz-initial', my: 1, fontWeight: 'bold', color: 'GrayText' }}><span style={{color:'black'}}>Total reviews: </span> {data?.ratings.total_reviews}✒️</Typography>
          <Typography variant='h6' sx={{ fontFamily: '-moz-initial', my: 1, fontWeight: 'bold', color: 'GrayText' }}><span style={{color:'black'}}>AI summary 🤖:</span> {data?.sentiment_analysis.summary_of_reviews}</Typography>
        </CardContent>
      </Card>
      <Typography variant='h5' sx={{fontWeight:'bold', m:1}}>Latest user revies ✒️: </Typography>
       <Box sx={{display:'flex', flexDirection:'column', maxHeight:'345px', width:{xs:'330px', md:'95%'}, p:1, m:1, overflowY:'auto', border:'1px solid grey', borderRadius:'8px'}}>
        {data?.ratings?.latest_10_reviews?.map((item, index) => (
          <Typography key={index} sx={{ my: 0.25, border:'1px solid rgba(0, 0, 0, 0.1)', borderRadius:2, p:1 }}>
            <strong>{item.reviewer_name}</strong>: {item.review_text} ({item.sentiment})
          </Typography>
        ))}
      </Box>
    </Box>
  )
}

export default RatingAndReviews
