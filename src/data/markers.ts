import type { GeoMarker } from '../types';

// In a real system, this would come from a backend endpoint (e.g. GET /api/markers)
// backed by a spatial database like PostGIS. Hardcoding it here keeps the demo
// focused on the 3D rendering + interaction layer.
export const markers: GeoMarker[] = [
  {
    id: 'colombo',
    name: 'Colombo',
    description: 'Commercial capital of Sri Lanka, on the west coast.',
    longitude: 79.8612,
    latitude: 6.9271,
    elevation: 0,
    category: 'city',
  },
  {
    id: 'sigiriya',
    name: 'Sigiriya',
    description: 'Ancient rock fortress, UNESCO World Heritage Site.',
    longitude: 80.7603,
    latitude: 7.9570,
    elevation: 200,
    category: 'landmark',
  },
  {
    id: 'kandy',
    name: 'Kandy',
    description: 'Last capital of the ancient kings, home to the Temple of the Tooth.',
    longitude: 80.6337,
    latitude: 7.2906,
    elevation: 500,
    category: 'city',
  },
  {
    id: 'ratnapura',
    name: 'Ratnapura',
    description: "Known as the 'City of Gems', center of Sri Lanka's gem mining industry.",
    longitude: 80.4037,
    latitude: 6.6828,
    elevation: 100,
    category: 'city',
  },
  {
    id: 'hambantota-port',
    name: 'Hambantota Port',
    description: 'Major maritime infrastructure project on the southern coast.',
    longitude: 81.1185,
    latitude: 6.1241,
    elevation: 0,
    category: 'infrastructure',
  },
];
