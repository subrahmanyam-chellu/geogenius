import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-defaulticon-compatibility";
import "leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css";
import { Box, Typography } from "@mui/material";

export default function MapView({ lat, lon, zoom = 13 }) {
  return (
    <Box sx={{width:{xs:'98%', md:'100%'}, height:{xs:'280px', md:'450px'}}}>
      <Typography variant="h5" sx={{fontWeight:'bold', mb:1}}><i className="fas fa-map"></i> Location map</Typography>
      <MapContainer
        center={[lat, lon]}
        zoom={zoom}
        style={{ height: "90%", width: "100%"}}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="© OpenStreetMap contributors"
        />
        <Marker position={[lat, lon]}>
          <Popup>{`Lat: ${lat}, Lon: ${lon}`}</Popup>
        </Marker>
      </MapContainer>
    </Box>
  );
}

