// Haversine formula: distance in km between a { latitude, longitude } point and a { lat, lng } point
interface UserPoint {
  latitude: number;
  longitude: number;
}

interface PlacePoint {
  lat: number;
  lng: number;
}

const toRad = (deg: number) => (deg * Math.PI) / 180;

export function distanceKm(from: UserPoint, to: PlacePoint): number {
  const R = 6371; // Earth radius in km
  const dLat = toRad(to.lat - from.latitude);
  const dLng = toRad(to.lng - from.longitude);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(from.latitude)) * Math.cos(toRad(to.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}