import {Map, View} from 'ol';
//import TileLayer from 'ol/layer/Tile';
import { Vector } from 'ol/source';
//import OSM from 'ol/source/OSM';
import GeoJSON from 'ol/format/GeoJSON';
import VectorLayer from 'ol/layer/Vector';
import VectorSource from 'ol/source/Vector';
import Link from 'ol/interaction/Link';

const countriesLayer = new VectorLayer({
  background: '#1a2b39',
  source: new VectorSource({
    format: new GeoJSON(),
    url: './data/simplified_countries.geojson',
  }),
});

const map = new Map({
  target: 'map',
  layers: [countriesLayer],
  view: new View({
    center: [0, 0],
    zoom: 2
  })
});

const featureOverlay = new VectorLayer({
  source: new VectorSource(),
  map: map,
  style: {
    'stroke-color': 'rgba(255, 255, 255, 0.7)',
    'stroke-width': 2,
  },
});

let highlight;
const displayFeatureInfo = function(pixel) {
  const feature = map.forEachFeatureAtPixel(pixel, function (feature) {
    return feature;
  });

  const info = document.getElementById('info');

  if (feature) {
    info.innerHTML = feature.get('SOVEREIGNT') || '&nbsp;';
  } else {
    info.innerHTML = '&nbsp;';
  }

  if (feature !== highlight) {
    if (highlight) {
      featureOverlay.getSource().removeFeature(highlight);
    }
    if (feature) {
      featureOverlay.getSource().addFeature(feature);
    }
    highlight = feature;
  }
};

map.on('pointermove', function(e) {
  if (e.dragging) {
    return;
  }
  displayFeatureInfo(e.pixel);
});

map.on('click', function(e) {
  displayFeatureInfo(e.pixel);
});

map.addInteraction(new Link());
