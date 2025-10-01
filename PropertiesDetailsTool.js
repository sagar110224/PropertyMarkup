
class PopupTool{
    constructor(map) {
        this.map=map
    }
    htmlForPopup(props) {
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
        return html;
    }

    createPopup(coords, html) {
        const popup = new mapboxgl.Popup({ closeButton: false, maxWidth: "300px" })
        .setLngLat(coords)
        .setHTML(html)
        .addTo(this.map);
        const closeBtn = popup.getElement().querySelector(".popup-close");
        if (closeBtn) closeBtn.addEventListener("click", () => popup.remove());
    }
    showPopup(feature) {
        const coords = feature.geometry.coordinates.slice();
        const props = feature.properties;
        const html = this.htmlForPopup(props);
        this.createPopup(coords, html);
    }

}