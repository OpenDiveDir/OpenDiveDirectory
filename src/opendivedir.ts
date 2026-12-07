import MaplibreStyle from './maplibre/style/base.json' ;
import 'maplibre-gl/dist/maplibre-gl.css';

import { AttributionControl, Map, NavigationControl, ScaleControl, setWorkerUrl, } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import type {StyleSpecification} from 'maplibre-gl';

import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';
setWorkerUrl(workerUrl);

window.addEventListener("load", (_event) => {
  const map = new Map({
      container: 'map',
      center: [-0.07, 50.85],
      zoom: 6,
      minZoom: 2,
      maxZoom: 17,
      style: MaplibreStyle as StyleSpecification,
      attributionControl: false
  });

  map.addControl(new NavigationControl({}));
  map.addControl(new ScaleControl({}));
  map.addControl(new AttributionControl({
    compact: true
  }));
});
