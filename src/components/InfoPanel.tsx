import type { GeoMarker } from '../types';

interface InfoPanelProps {
  marker: GeoMarker | null;
  onClose: () => void;
}

const categoryColor: Record<GeoMarker['category'], string> = {
  city: '#4FC3F7',
  landmark: '#FFB74D',
  infrastructure: '#81C784',
};

// A simple presentational component — props in, JSX out.
// No internal state here; the parent (App) owns "which marker is selected".
export function InfoPanel({ marker, onClose }: InfoPanelProps) {
  if (!marker) return null;

  return (
    <div className="info-panel">
      <button className="info-panel__close" onClick={onClose} aria-label="Close">
        ×
      </button>
      <span
        className="info-panel__tag"
        style={{ backgroundColor: categoryColor[marker.category] }}
      >
        {marker.category}
      </span>
      <h2>{marker.name}</h2>
      <p>{marker.description}</p>
      <dl className="info-panel__coords">
        <dt>Longitude</dt>
        <dd>{marker.longitude.toFixed(4)}°</dd>
        <dt>Latitude</dt>
        <dd>{marker.latitude.toFixed(4)}°</dd>
        <dt>Elevation</dt>
        <dd>{marker.elevation} m</dd>
      </dl>
    </div>
  );
}
