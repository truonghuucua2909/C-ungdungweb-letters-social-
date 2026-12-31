import MapPicker from "../components/MapPicker";

export default function MapPage({
  postLocation,
  onSelectLocation,
}) {
  return (
    <section className="route-card">
      <h2>🗺️ Bản đồ</h2>

      <p>
        Tìm kiếm địa điểm hoặc chọn vị trí
        để đính kèm vào bài viết.
      </p>

      <MapPicker
        value={postLocation}
        onSelect={onSelectLocation}
      />
    </section>
  );
}