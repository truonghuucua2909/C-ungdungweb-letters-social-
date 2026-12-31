import { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  useMap,
  useMapEvents,
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";

const center = [10.7769, 106.7009];

const pin = L.divIcon({
  className: "map-pin",
  html: "📍",
  iconSize: [36, 36],
  iconAnchor: [18, 32],
});

function SelectLocation({ onSelect }) {
  useMapEvents({
    click(e) {
      onSelect({
        lat: e.latlng.lat,
        lng: e.latlng.lng,
      });
    },
  });

  return null;
}

function MoveMap({ position }) {
  const map = useMap();

  useEffect(() => {
    if (position) {
      map.panTo([position.lat, position.lng]);
    }
  }, [position, map]);

  return null;
}

export default function MapPicker({ onSelect, value }) {
  const [position, setPosition] = useState(value || null);
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(false);

  async function searchLocation(e) {
    e.preventDefault();

    if (!keyword.trim() || loading) return;

    setLoading(true);

    try {
      const url =
        "https://nominatim.openstreetmap.org/search" +
        "?format=json&limit=1&q=" +
        encodeURIComponent(keyword.trim());

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Lỗi tìm kiếm");
      }

      const data = await response.json();

      if (data.length > 0) {
        setPosition({
          lat: Number(data[0].lat),
          lng: Number(data[0].lon),
          name: data[0].display_name,
        });
      } else {
        alert("Không tìm thấy địa điểm!");
      }
    } catch {
      alert("Không thể tìm kiếm địa điểm!");
    } finally {
      setTimeout(() => setLoading(false), 1200);
    }
  }

  return (
    <div className="map-card">
      <h3>📍 Bản đồ cộng đồng</h3>

      <form
        className="map-search"
        onSubmit={searchLocation}
      >
        <input
          placeholder="Tìm địa điểm..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />

        <button type="submit" disabled={loading}>
          {loading ? "..." : "🔍"}
        </button>
      </form>

      <MapContainer
  center={position ? [position.lat, position.lng] : center}
  zoom={13}
  scrollWheelZoom={true}
  className="location-map"
  style={{
    height: "350px",
    width: "100%",
    borderRadius: "12px",
    zIndex: 0,
  }}
>
        <TileLayer
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        />

        <SelectLocation onSelect={setPosition} />

        <MoveMap position={position} />

        {position && (
          <Marker
            position={[position.lat, position.lng]}
            icon={pin}
          />
        )}
      </MapContainer>

      {position && (
        <p className="selected-location">
          📍 Đã chọn: {position.lat.toFixed(5)},{" "}
          {position.lng.toFixed(5)}
        </p>
      )}

      <button
        className="use-location-btn"
        disabled={!position}
        onClick={() => onSelect(position)}
      >
        Sử dụng vị trí này cho bài đăng
      </button>
    </div>
  );
}