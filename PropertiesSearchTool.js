export class SearchProperties{
    constructor(map,geojsondata) {
        this.map = map;
        this.geojsonData = geojsondata;
    }
    // === Show Popup (attribute table) ===
    showPopup(feature) {
        const coords = feature.geometry.coordinates.slice();
        const props = feature.properties;

        let html = `<div class="property-popup">
                    <div class="popup-header">
                    🏠 ${props['Locality Name'] || props.name || 'Property Info'}
                    <span class="popup-close">&times;</span>
                    </div>
                    <div class="popup-body"><table>`;
        for (let key in props) {
            html += `<tr><td><b>${key}</b></td><td>${props[key]}</td></tr>`;
        }
        html += `</table></div></div>`;

        const popup = new mapboxgl.Popup({ closeButton: false, maxWidth: "300px" })
            .setLngLat(coords)
            .setHTML(html)
            .addTo(this.map);

        const closeBtn = popup.getElement().querySelector(".popup-close");
        if (closeBtn) closeBtn.addEventListener("click", () => popup.remove());
    }
    // === Fly to feature + show popup ===
    flyToFeature(feature) {
        const coords = feature.geometry.coordinates;
        this.map.flyTo({ center: coords, zoom: 15 });
        this.showPopup(feature);
    }
    search_addEventListener(searchInput,searchResults) {
        searchInput.addEventListener('input', () => {
            const query = searchInput.value.toLowerCase();
            searchResults.innerHTML = '';
    
            if (!query || !this.geojsonData) return;
    
            const matches = this.geojsonData.features.filter(f => {
                const locality = f.properties['Locality Name'];
                return locality && locality.toLowerCase().includes(query.toLowerCase());
            });
    
            matches.forEach(f => {
                const name = f.properties['Locality Name'];
                const highlighted = name.replace(
                    new RegExp(query, 'gi'),
                    match => `<span class="highlight">${match}</span>`
                );
    
                const li = document.createElement('li');
                li.innerHTML = highlighted;
                li.addEventListener('click', () => {
                    this.flyToFeature(f);
                    searchResults.innerHTML = '';
                    searchInput.value = name;
                });
                searchResults.appendChild(li);
            });
        });
    }
    resetbtn_addEventListener(searchInput,searchResults,resetBtn) {
        resetBtn.addEventListener('click', () => {
            searchInput.value = '';
            searchResults.innerHTML = '';
            this.map.flyTo({ center: [75.78644, 26.91503], zoom: 11 });
        });
    }
    setupSearch(search_input_id, search_results_id, reset_btn_id) {
        const searchInput = document.getElementById(search_input_id);
        const searchResults = document.getElementById(search_results_id);
        const resetBtn = document.getElementById(reset_btn_id);
        this.search_addEventListener(searchInput, searchResults);
        this.resetbtn_addEventListener(searchInput,searchResults,resetBtn);
    }
}

export class ToggleSearchBtn{
    constructor(map) { this.map = map }
    toggleButton(tool_id, onClick_div_id) {
        document.getElementById(tool_id).addEventListener("click", () => {
            document.getElementById(onClick_div_id).classList.toggle('hidden');
        })
    }
}

    