import { BuildinPlugin, EventListener, fetchData } from './CommonFunctions.js'
import {SearchProperties,ToggleSearchBtn} from './PropertiesSearchTool.js'
mapboxgl.accessToken = 'pk.eyJ1IjoicHJvcGVydHljaWJpaWwiLCJhIjoiY21mZjk4dXBqMGNtazJ2c2MwOHB5bGM3cSJ9.Y8y0y-zyT9ARpsKoTRz_jA';

// === Initialize Map ===
const map = new mapboxgl.Map({
    container: 'map',
    style: 'mapbox://styles/mapbox/streets-v12',
    center: [75.78644, 26.91503], // Jaipur coords
    zoom: 11
});

// === Data source ===
const dataSourceUrl = 'data/data.geojson';

// === Data Layers ===
const data_layers = {
    properties: {
        id: 'property-points',
        sourceId: 'properties',
        data: dataSourceUrl,
        iconUrl: 'data/house.jpg',
        iconName: 'house-icon',
        iconSize: 0.12
    }
};

const buildin_plugin = new BuildinPlugin(map);
//Add navigation controls
buildin_plugin.addNavControl();
//search properties tool
const toggle_searchbtn = new ToggleSearchBtn(map);
toggle_searchbtn.toggleButton('PropertySearchButton', 'searchContainer');
const geojsonData = new fetchData(map);
geojsonData.fetchDatafromGeojson(data_layers);
const search_prop = new SearchProperties(map, geojsonData);
search_prop.setupSearch('searchInput', 'searchResults', 'resetSearch');
// const toggle_buttons = new EventListener(map);
// //open menu on clicking search properties button
// toggle_buttons.toggleButton('PropertySearchButton', 'searchContainer');
// //toggle properties layer
// toggle_buttons.toggleCheckboxes('toggleProperties', data_layers.properties.id);

// //toggle basemap tool button
// toggle_buttons.toggleButton('layerBtn', 'layerMenu');
// //switch basemap on changing dropdown
// toggle_buttons.switchBasemap('basemaps');

