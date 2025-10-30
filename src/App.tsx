import MapLibreMap from './MapLibreMap'
import LeafletMap from './LeafletMap'

function App() {
  return (
    <div className="h-screen w-full flex">
      <div className="w-1/2 relative">
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-[1000] bg-white p-2 rounded shadow-md">
          <h3 className="font-bold text-sm">MapLibre GL</h3>
        </div>
        <MapLibreMap />
      </div>

      <div className="w-1/2 relative border-l-2 border-gray-300">
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-[1000] bg-white p-2 rounded shadow-md">
          <h3 className="font-bold text-sm">Leaflet</h3>
        </div>
        <LeafletMap />
      </div>
    </div>
  )
}

export default App
