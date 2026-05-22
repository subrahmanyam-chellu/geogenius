import { Box, Typography, useTheme } from '@mui/material'
import { PieChart } from '@mui/x-charts/PieChart';
import React from 'react'

const SentimentAnalysis = ({ data }) => {
  const theme = useTheme();


  return (
    <Box sx={{width:{xs:'98%', sm:'35%', md:'35%'}, gap:2, boxShadow:'0px 4px 20px rgba(0, 0, 0, 0.1)', "&:hover": { boxShadow: '0px 8px 30px rgba(0, 0, 0, 0.2)' }, borderRadius:'8px', maxHeight:'395px', p:2 }}>
      <Typography variant='h5' sx={{fontWeight:'bold', mb:3}}>Sentiment analysis🤖:</Typography>
      <Box sx={{display:'flex', gap:1, justifyContent:'center'}}>
        <Typography variant='body1' color='success' sx={{textAlign:'center', color:'#ffff', p:0.5, border:'1px solid black', borderRadius:5, backgroundColor:'#0d4802'}}>😊Positive: {data?.sentiment_analysis.positive_count}</Typography>
        <Typography variant='body1'  color='error' sx={{textAlign:'center', color:'#ffff', p:0.5, border:'1px solid black', borderRadius:5, backgroundColor:'#860b04'}}>😔Negative: {data?.sentiment_analysis.negative_count}</Typography>
        <Typography variant='body1' sx={{textAlign:'center', color:'white', p:0.5, border:'1px solid black', borderRadius:5, backgroundColor:'#444244'}}>😑Neutral: {data?.sentiment_analysis.negative_count}</Typography>
      </Box>
      <PieChart skipAnimation={false}
        series={[
          {
            data: [
              { id: 0, value: data?.sentiment_analysis.positive_count, label: 'Positive Reviews', color: theme.palette.success.main },
              { id: 1, value: data?.sentiment_analysis.negative_count, label: 'Negative Reviews', color: theme.palette.error.main },
              { id: 2, value: data?.sentiment_analysis.neutral_count, label: 'Neutral Reviews', color: theme.palette.info.main },
            ],
            highlightScope: { fade: 'global', highlight: 'item' },
            faded: { innerRadius: 30, additionalRadius: -30, color: 'gray' },
            cornerRadius:10, paddingAngle:2
          },
        ]}
        width={250}
        height={250}
      />
      <Typography variant='h6' sx={{textAlign:'center'}}> Overall sentiment: {data?.sentiment_analysis.overall_sentiment}</Typography>
    </Box>
  )
}

export default SentimentAnalysis
