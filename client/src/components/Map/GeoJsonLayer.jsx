import React, { useEffect, useRef } from "react";
import { getFeatureColors, getFeatureLabel } from "../../utils/colorMapper";

/**
 * Renders a GeoJSON FeatureCollection onto a Leaflet map instance.
 *
 * Handles:
 *   - Polygons     → filled shapes
 *   - LineStrings  → styled paths
 *   - Points       → custom DivIcon markers with conditional labels
 *
 * Interactions:
 *   - Hover  → highlight + tooltip
 *   - Click  → fires onFeatureClick(feature)
 *
 * Behavior:
 *   - Point labels stay hidden at low zoom to avoid clutter
 *   - Labels appear automatically when user zooms in enough
 */
const LABEL_MIN_ZOOM = 18;

const GeoJsonLayer = ({ L, map, data, onFeatureClick }) => {
  const layerRef = useRef(null);

  useEffect(() => {
    if (!map || !data || !L) return;

    if (layerRef.current) {
      layerRef.current.remove();
      layerRef.current = null;
    }

    const syncPointLabelsVisibility = () => {
      map
        .getContainer()
        .style.setProperty(
          "--geo-point-label-display",
          map.getZoom() >= LABEL_MIN_ZOOM ? "block" : "none"
        );
    };

    syncPointLabelsVisibility();

    layerRef.current = L.geoJSON(data, {
      // ── Polygon + LineString styles ──────────────────────────────────────
      style: (feature) => {
        const { fill, stroke } = getFeatureColors(feature);
        const isLine =
          feature.geometry?.type === "LineString" ||
          feature.geometry?.type === "MultiLineString";

        return {
          color: stroke,
          weight: isLine ? 3 : 2,
          opacity: isLine ? 0.85 : 0.95,
          fillColor: fill,
          fillOpacity: isLine ? 0 : 0.42,
          dashArray: isLine ? "0" : undefined,
          lineCap: "round",
          lineJoin: "round",
        };
      },

      // ── Point markers ─────────────────────────────────────────────────────
      pointToLayer: (feature, latlng) => {
        const { fill, stroke } = getFeatureColors(feature);
        const label = getFeatureLabel(feature) || "Unnamed";

        const pinIcon = L.divIcon({
          className: "",
          html: `
            <div style="
              position: relative;
              display: flex;
              flex-direction: column;
              align-items: center;
              cursor: pointer;
            ">
              <!-- Pin head -->
              <div style="
                width: 28px;
                height: 28px;
                border-radius: 50% 50% 50% 0;
                transform: rotate(-45deg);
                background: ${fill};
                border: 2px solid ${stroke};
                box-shadow: 0 2px 8px ${fill}88;
                display: flex;
                align-items: center;
                justify-content: center;
              ">
                <div style="
                  width: 8px;
                  height: 8px;
                  border-radius: 50%;
                  background: white;
                  transform: rotate(45deg);
                "></div>
              </div>

              <!-- Label bubble -->
              <div
                class="geo-point-label"
                style="
                  display: var(--geo-point-label-display, none);
                  margin-top: 4px;
                  background: rgba(10,14,20,0.88);
                  color: ${fill};
                  font-family: 'Space Mono', monospace;
                  font-size: 9px;
                  font-weight: 700;
                  letter-spacing: 0.06em;
                  padding: 3px 7px;
                  border-radius: 4px;
                  border: 1px solid ${stroke}55;
                  white-space: nowrap;
                  box-shadow: 0 2px 8px rgba(0,0,0,0.4);
                  max-width: 120px;
                  overflow: hidden;
                  text-overflow: ellipsis;
                  pointer-events: none;
                "
              >
                ${label}
              </div>
            </div>
          `,
          iconSize: [28, 60],
          iconAnchor: [14, 28],
          popupAnchor: [0, -32],
        });

        return L.marker(latlng, { icon: pinIcon });
      },

      // ── Hover + click interactions ─────────────────────────────────────
      onEachFeature: (feature, layer) => {
        const { fill } = getFeatureColors(feature);
        const label = getFeatureLabel(feature) || "Unnamed";
        const geomType = feature.geometry?.type;
        const isLine =
          geomType === "LineString" || geomType === "MultiLineString";
        const isPoint = geomType === "Point" || geomType === "MultiPoint";

        layer.on("mouseover", (e) => {
          if (!isPoint && layer.setStyle) {
            layer.setStyle({
              fillOpacity: isLine ? 0 : 0.7,
              weight: isLine ? 5 : 3,
              color: fill,
            });
          }

          map.getContainer().style.cursor = "pointer";

          layer
            .bindTooltip(
              `<span style="color:${fill};font-weight:700">${label}</span>`,
              {
                permanent: false,
                direction: "top",
                className: "geo-tooltip",
              }
            )
            .openTooltip(isPoint ? layer.getLatLng() : e.latlng);
        });

        layer.on("mouseout", () => {
          if (!isPoint && layer.setStyle) {
            const { stroke } = getFeatureColors(feature);
            layer.setStyle({
              fillOpacity: isLine ? 0 : 0.42,
              weight: isLine ? 3 : 2,
              color: stroke,
            });
          }

          map.getContainer().style.cursor = "";
          layer.unbindTooltip();
        });

        layer.on("click", () => {
          if (onFeatureClick) onFeatureClick(feature);
        });
      },
    }).addTo(map);

    // Update label visibility after layer is added and on every zoom change
    const handleZoomEnd = () => {
      syncPointLabelsVisibility();
    };

    map.on("zoomend", handleZoomEnd);

    return () => {
      map.off("zoomend", handleZoomEnd);
      map.getContainer().style.removeProperty("--geo-point-label-display");

      if (layerRef.current) {
        layerRef.current.remove();
        layerRef.current = null;
      }
    };
  }, [L, map, data, onFeatureClick]);

  return null;
};

export default React.memo(GeoJsonLayer);
