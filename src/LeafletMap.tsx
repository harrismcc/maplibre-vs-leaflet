import { MapContainer, Marker, Popup, useMap } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import 'maplibre-gl/dist/maplibre-gl.css'
import { useEffect } from 'react'
import L from 'leaflet'
import type { LatLngExpression } from 'leaflet'

// Import the maplibre-gl-leaflet plugin
import '@maplibre/maplibre-gl-leaflet'

function MapLibreLayer() {
  const map = useMap()

  useEffect(() => {
    // Add MapLibre GL layer with Radar
    const glLayer = (L as any).maplibreGL({
      style: `https://api.radar.io/maps/styles/radar-default-v1?publishableKey=prj_live_pk_462b872899f76255d0b8cf868b4d8881de42005b`,
      attribution: '&copy; <a href="https://radar.com">Radar</a>'
    })

    map.addLayer(glLayer)

    return () => {
      map.removeLayer(glLayer)
    }
  }, [map])

  return null
}

function LeafletMap() {
  const position: LatLngExpression = [51.505, -0.09]

  useEffect(() => {
    // Add custom CSS to control z-index issues
    const style = document.createElement('style')
    style.innerHTML = `
      .leaflet-maplibre-gl-layer {
        z-index: 1 !important;
      }
      .leaflet-control-container {
        z-index: 999 !important;
      }
    `
    document.head.appendChild(style)

    return () => {
      document.head.removeChild(style)
    }
  }, [])

  return (
    <div className="h-full">
      <MapContainer
        center={position}
        zoom={13}
        style={{ height: '100%', width: '100%' }}
      >
        <MapLibreLayer />
        <Marker position={position}>
          <Popup>
            Leaflet + MapLibre GL with Radar tiles
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  )
}

export default LeafletMap
