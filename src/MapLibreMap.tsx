import Map, { Marker } from 'react-map-gl/maplibre'
import 'maplibre-gl/dist/maplibre-gl.css'

function MapLibreMap() {
  return (
    <Map
      initialViewState={{
        longitude: -0.09,
        latitude: 51.505,
        zoom: 13
      }}
      mapStyle="https://api.radar.io/maps/styles/radar-default-v1?publishableKey=prj_live_pk_462b872899f76255d0b8cf868b4d8881de42005b"
      style={{ width: '100%', height: '100%' }}
    >
      <Marker longitude={-0.09} latitude={51.505} color="red" />
    </Map>
  )
}

export default MapLibreMap
