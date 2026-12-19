import {Map, View} from 'ol';
//import TileLayer from 'ol/layer/Tile';
import { Vector } from 'ol/source';
//import OSM from 'ol/source/OSM';
import GeoJSON from 'ol/format/GeoJSON';
import VectorLayer from 'ol/layer/Vector';
import VectorSource from 'ol/source/Vector';
import Link from 'ol/interaction/Link';
import * as turf from '@turf/turf';

const R = Math.floor((Math.random() * 257) + 1);

/* NOTE:
  France might cause issues since it has overseas territories
  which are spread across the world and are not differentiated by their names.
  Ex: Reunion is called France, and is a part of the France polygon.

  Troublemaker Feature IDs: 21
*/

const source = new VectorSource({
  format: new GeoJSON(),
  url: './data/countries_id.geojson',
});


const countriesLayer = new VectorLayer({
  background: '#1a2b39',
  source: source,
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

  const format = new GeoJSON();
  const turfPoly = format.writeFeatureObject(feature);
  const turfCentroid = turf.centroid(turfPoly);
  const marker = format.readFeature(turfCentroid);
  //Unsure whether projection transform is needed like in OL example
  source.addFeature(marker);

  const info = document.getElementById('info');
  const fid = document.getElementById('fid'); //debug

  if (feature) {
    info.innerHTML = feature.get('ADMIN') || '&nbsp;';
    fid.innerHTML = feature.getId() || 'no id'; //debug
  } else {
    info.innerHTML = '&nbsp;';
    fid.innerHTML = '&nbsp;'; //debug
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

  return feature.getId();
};

/*
map.on('pointermove', function(e) {
  if (e.dragging) {
    return;
  }
  displayFeatureInfo(e.pixel);
}); */

map.on('rendercomplete', function() {
  const random = document.getElementById('random');
  const name = source.getFeatureById(R).get('ADMIN');
  random.innerHTML = name || "no country found";
});

map.on('click', function(e) {
  const id = displayFeatureInfo(e.pixel);
});

map.addInteraction(new Link());
