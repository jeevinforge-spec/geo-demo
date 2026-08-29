import { useState, useCallback } from 'react';
import { Viewer, Entity, PointGraphics, LabelGraphics } from 'resium';
import { Cartesian3, Color, Entity as CesiumEntity, VerticalOrigin, Cartesian2 } from 'cesium';
import { markers } from './data/markers';
import type { GeoMarker } from './types';
import { InfoPanel } from './components/InfoPanel';
import './App.css';

const categoryCesiumColor: Record<GeoMarker['category'], Color> = {
  city: Color.fromCssColorString('#4FC3F7'),
  landmark: Color.fromCssColorString('#FFB74D'),
  infrastructure: Color.fromCssColorString('#81C784'),
};

function App() {
  // React state: which marker (if any) is currently selected.
  // This is the piece of "UI truth" everything else derives from.
  const [selected, setSelected] = useState<GeoMarker | null>(null);

  // Cesium tells us which Entity got selected (or undefined, if the user
  // clicked empty space). We map that back to our own GeoMarker by id.
  const handleSelectedEntityChange = useCallback((entity?: CesiumEntity) => {
    if (!entity) {
      setSelected(null);
      return;
    }
    const found = markers.find((m) => m.id === entity.id) ?? null;
    setSelected(found);
  }, []);

  return (
    <div className="app">
      <header className="app__header">
        <h1>Sri Lanka — 3D Geospatial Demo</h1>
        <p>Click a marker to see details. Drag to rotate, scroll to zoom.</p>
      </header>

      <Viewer
        full
        timeline={false}
        animation={false}
        baseLayerPicker={false}
        homeButton={true}
        navigationHelpButton={false}
        sceneModePicker={true}
        onSelectedEntityChange={handleSelectedEntityChange}
      >
        {markers.map((marker) => (
          <Entity
            key={marker.id}
            id={marker.id}
            name={marker.name}
            // Cartesian3.fromDegrees(lng, lat, height) converts our human-readable
            // coordinates into Cesium's internal 3D Cartesian coordinate system.
            position={Cartesian3.fromDegrees(
              marker.longitude,
              marker.latitude,
              marker.elevation
            )}
          >
            <PointGraphics
              pixelSize={14}
              color={categoryCesiumColor[marker.category]}
              outlineColor={Color.WHITE}
              outlineWidth={2}
            />
            <LabelGraphics
              text={marker.name}
              font="14px sans-serif"
              fillColor={Color.WHITE}
              outlineColor={Color.BLACK}
              outlineWidth={2}
              verticalOrigin={VerticalOrigin.TOP}
              pixelOffset={new Cartesian2(0, 20)}
            />
          </Entity>
        ))}
      </Viewer>

      <InfoPanel marker={selected} onClose={() => setSelected(null)} />
    </div>
  );
}

export default App;
