// class BasemapSwitcher{
//     constructor() { }
    
// }

export class BuildinPlugin{
    constructor(map) { 
        this.map = map;
    }
    addNavControl() {
        this.map.addControl(new mapboxgl.NavigationControl());
    }
}

export class EventListener{
    constructor(map) {
        this.map = map;
    }
    check_visibility(element) {
        return element.target.checked;
    }
    toggleCheckboxes(tool_id, layer_id) {
        document.getElementById(tool_id).addEventListener('change', (e) => {
            const visibility = this.check_visibility(e);
            const property_visibility = visibility ? "visible" : "none";
            if (this.map.getLayer(layer_id)) {
                this.map.setLayoutProperty(layer_id,'visibility',property_visibility)
            }
        })
    }
    toggleButton(tool_id, onClick_div_id) {
        document.getElementById(tool_id).addEventListener("click", () => {
            document.getElementById(onClick_div_id).classList.toggle('hidden');
        })
    }
    switchBasemap(tool_id,add_layers_callback) {
        document.getElementById(tool_id).addEventListener('change', (e) => {
            this.map.setStyle('mapbox://styles/mapbox/' + e.target.value);
            this.map.once('style.load', () => addGeoJsonLayers());
        });
    }
}

export class fetchData {
    constructor(map) {
        this.map = map;
    }
    // === Add GeoJSON Layers ===
    addGeoJsonLayers() {
        for (const key in dataLayers) {
            const layer = dataLayers[key];

            if (map.getLayer(layer.id)) map.removeLayer(layer.id);
            if (map.getSource(layer.sourceId)) map.removeSource(layer.sourceId);
            if (map.hasImage(layer.iconName)) map.removeImage(layer.iconName);

            map.loadImage(layer.iconUrl, (error, image) => {
                if (error) throw error;

                if (!map.hasImage(layer.iconName)) {
                    map.addImage(layer.iconName, image);
                }

                fetch(layer.data)
                    .then(res => res.json())
                    .then(data => {
                        geojsonData = data; // store for search

                        if (!map.getSource(layer.sourceId)) {
                            map.addSource(layer.sourceId, { type: 'geojson', data });
                        }

                        if (!map.getLayer(layer.id)) {
                            map.addLayer({
                                id: layer.id,
                                type: 'symbol',
                                source: layer.sourceId,
                                layout: {
                                    'icon-image': layer.iconName,
                                    'icon-size': layer.iconSize,
                                    'icon-allow-overlap': true,
                                    'text-field': ['get', 'name'],
                                    'text-offset': [0, 1.2],
                                    'text-anchor': 'top',
                                    'visibility': 'visible'
                                },
                                paint: { 'text-color': '#2c3e50' }
                            });

                            map.on('mouseenter', layer.id, () => map.getCanvas().style.cursor = 'pointer');
                            map.on('mouseleave', layer.id, () => map.getCanvas().style.cursor = '');
                        }

                        // Popup on click
                        map.on('click', layer.id, (e) => {
                            showPopup(e.features[0]);
                        });
                    });
            });
        }
    }
    fetchDatafromGeojson(datalayer) {
        let geojsondata = null;
        for (const key in datalayer) {
            const layer = datalayer[key];
            fetch(layer.data)
                .then(res => res.json())
                .then(data => {
                    geojsondata = data;
            })
        }
        return geojsondata;
    }
}
