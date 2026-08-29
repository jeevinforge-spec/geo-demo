// A single point of interest on the 3D globe.
// This shape deliberately mirrors a GeoJSON "Point" Feature's properties,
// since GeoJSON is the format you'll most likely see referenced in the interview.
export interface GeoMarker {
  id: string;
  name: string;
  description: string;
  // Standard geospatial coordinate order: longitude first, then latitude.
  // (This trips people up — GeoJSON is [lng, lat], not [lat, lng].)
  longitude: number;
  latitude: number;
  // Height above the ellipsoid, in meters. 0 = ground level.
  elevation: number;
  category: 'city' | 'landmark' | 'infrastructure';
}
