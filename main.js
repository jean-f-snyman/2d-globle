import {Map, View} from 'ol';
//import TileLayer from 'ol/layer/Tile';
import { Vector } from 'ol/source';
//import OSM from 'ol/source/OSM';
import GeoJSON from 'ol/format/GeoJSON';
import VectorLayer from 'ol/layer/Vector';
import VectorSource from 'ol/source/Vector';
import Link from 'ol/interaction/Link';

const map = new Map({
  target: 'map',
  layers: [
    new VectorLayer({
      source: new VectorSource({
        format: new GeoJSON(),
        url: './data/simplified_countries.geojson',
      }),
    })
  ],
  view: new View({
    center: [0, 0],
    zoom: 2
  })
});

//Added for performance improvement
map.addInteraction(new Link());
