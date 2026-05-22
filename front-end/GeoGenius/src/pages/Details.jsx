import React, { useState, useEffect } from 'react';
import ButtonAppBar from '../components/ButtonAppBar';
import Footer from '../components/Footer';
import { Box, Card, CardContent, Skeleton } from '@mui/material';
import { useLocation } from 'react-router-dom';
import BasicDetails from '../components/BasicDetails';
import axios from 'axios';
import RatingAndReviews from '../components/RatingAndReviews';
import SentimentAnalysis from '../components/SentimentAnalysis';
import MapView from '../components/MapView';
import StructuredData from '../components/StructuredData';
import NearBy from '../components/NearBy';
import Images from '../components/Images';
import Buttons from '../components/Buttons';
import ScrollUp from '../components/ScrollUp';

const Details = () => {
  const [placeData, setPlaceData] = useState(null);
  const [name, setName] = useState();
  const [data, setData] = useState();

  const location = useLocation();
  const inData = location.state?.data;
  const inName = location.state?.name;

  useEffect(()=>{
    if(inName){
      setName(inName);
    }
    if(inData || !inData){
      setData(inData);
    }
  },[inName]);

  useEffect(() => {
    
    const getData = async (name) => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/auto_complete`, {
          params: {
            place: name,
            format: "json",
            limit:1,
            addressdetails: 1,
          }
        });
        setData(response.data[0]);
      } catch (error) {
        console.log(error.message);
      }
    };

    const fetchDetails = async () => {
      try {
        const url = `${import.meta.env.VITE_BACKEND_URL}/place_details?name=${data.name}&lat=${data.lat}&lon=${data.lon}`;
        const response = await axios.get(url);
        setPlaceData(response.data);
      } catch (err) {
        console.error(err);
      }
    };

    if (!data && name) {
      getData(name);
    }

    if (!placeData && data) {
      fetchDetails();
    }
    
  }, [name, data, placeData]);

  return (
    <Box>
      <ButtonAppBar />
      <Buttons/>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 3, gap: 2, justifyContent: { xs: 'center', md: 'flex-start' } }}>
        {(placeData && data) ? (
          <BasicDetails data={data} des={placeData?.place_details?.description} />
        ) : (
          <Card sx={{ width: { xs: '97%', sm: '70%', md: '90%' }, boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.1)', "&:hover": { boxShadow: '0px 8px 30px rgba(0, 0, 0, 0.2)' }, borderRadius: '8px' }}>
            <CardContent>
              <Skeleton variant='text' sx={{ fontSize: '1.5rem' }}></Skeleton>
              <Skeleton variant='text' sx={{ fontSize: '1.5rem' }}></Skeleton>
              <Skeleton variant='text' sx={{ fontSize: '1.5rem' }}></Skeleton>
              <Skeleton variant='text' sx={{ fontSize: '1.5rem' }}></Skeleton>
            </CardContent>
          </Card>
        )}

        {(placeData && data) ? (
          <RatingAndReviews data={placeData} />
        ) : (
          <Card sx={{ width: { xs: '98%', sm: '70%', md: '50%' }, height: '500px', boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.1)', "&:hover": { boxShadow: '0px 8px 30px rgba(0, 0, 0, 0.2)' }, borderRadius: '8px' }}>
            <CardContent>
              <Skeleton variant='text' sx={{ fontSize: '1.5rem' }}></Skeleton>
              <Skeleton variant='text' sx={{ fontSize: '1.5rem' }}></Skeleton>
              <Skeleton variant='text' sx={{ fontSize: '1.5rem' }}></Skeleton>
              <Skeleton variant='text' sx={{ fontSize: '1.5rem' }}></Skeleton>
              <Skeleton variant='rectangular' sx={{ width: '330px', height: '345px' }}></Skeleton>
            </CardContent>
          </Card>
        )}

        {(placeData && data) ? (
          <SentimentAnalysis data={placeData} />
        ) : (
          <Card sx={{ width: { xs: '98%', sm: '70%', md: '35%' }, height: '395px', boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.1)', "&:hover": { boxShadow: '0px 8px 30px rgba(0, 0, 0, 0.2)' }, borderRadius: '8px', justifyContent: 'center' }}>
            <CardContent>
              <Skeleton variant='circular' sx={{ width: '250px', height: '250px', justifySelf: 'center' }}></Skeleton>
              <Skeleton variant='text' sx={{ fontSize: '1.5rem' }}></Skeleton>
            </CardContent>
          </Card>
        )}

        {(placeData && data)?<MapView lat={data?.lat || 19.076} lon={data?.lon || 72.8777} />:(
          <Box type='rectangular' sx={{width:{xs:'98%', md:'100%'}, height:{xs:'280px', md:'450px'}}}>
            <Skeleton type='text' sx={{fontSize:'1.5rem'}}></Skeleton>
            <Skeleton type='rectangular' sx={{width:{xs:'96%', md:'98%'}, height:{xs:'280px', md:'450px'}}}></Skeleton>
          </Box>
        )}

        {data ? (
          <NearBy data={data} placeData={placeData} />
        ) : (
          <Card sx={{ width: { xs: '98%', sm: '70%', md: '50%' }, my: 4, boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.1)', "&:hover": { boxShadow: '0px 8px 30px rgba(0, 0, 0, 0.2)' }, borderRadius: '8px' }}>
            <CardContent>
              <Skeleton variant='text' sx={{ fontSize: '1.5rem' }}></Skeleton>
              <Skeleton variant='text' sx={{ fontSize: '1.5rem' }}></Skeleton>
              <Skeleton variant='text' sx={{ fontSize: '1.5rem' }}></Skeleton>
              <Skeleton variant='text' sx={{ fontSize: '1.5rem' }}></Skeleton>
            </CardContent>
          </Card>
        )}

        <Images />

        {placeData ? (
          <StructuredData data={placeData} />
        ) : (
          <Card sx={{ width: { xs: '98%', sm: '70%', md: '50%' }, my: 4, boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.1)', "&:hover": { boxShadow: '0px 8px 30px rgba(0, 0, 0, 0.2)' }, borderRadius: '8px' }}>
            <CardContent>
              <Skeleton variant='text' sx={{ fontSize: '1.5rem' }}></Skeleton>
              <Skeleton variant='text' sx={{ fontSize: '1.5rem' }}></Skeleton>
              <Skeleton variant='text' sx={{ fontSize: '1.5rem' }}></Skeleton>
              <Skeleton variant='text' sx={{ fontSize: '1.5rem' }}></Skeleton>
              <Skeleton variant='text' sx={{ fontSize: '1.5rem' }}></Skeleton>
              <Skeleton variant='text' sx={{ fontSize: '1.5rem' }}></Skeleton>
              <Skeleton variant='text' sx={{ fontSize: '1.5rem' }}></Skeleton>
              <Skeleton variant='text' sx={{ fontSize: '1.5rem' }}></Skeleton>
            </CardContent>
          </Card>
        )}

      </Box>
      <ScrollUp />
      <Footer />
    </Box>
  );
};

export default Details;
