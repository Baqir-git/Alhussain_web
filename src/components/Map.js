// Lightweight embed using Google Maps' no-API-key iframe mode — avoids
// needing a Maps JavaScript API key/billing setup just to show a pin.
// Swap for @react-google-maps/api or Mapbox GL later if you need
// interactive markers/clustering.
export default function Map({ address, className = "" }) {
  if (!address) return null;

  const query = encodeURIComponent(address);

  return (
    <div className={`overflow-hidden rounded-lg border border-gray-100 ${className}`}>
      <iframe
        title="Property location"
        width="100%"
        height="300"
        style={{ border: 0 }}
        loading="lazy"
        src={`https://www.google.com/maps?q=${query}&output=embed`}
      />
    </div>
  );
}
