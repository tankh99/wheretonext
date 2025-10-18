import * as THREE from "three";

/**
 * Convert latitude/longitude to 3D Cartesian coordinates on a sphere
 * @param lat Latitude in degrees (-90 to 90)
 * @param lon Longitude in degrees (-180 to 180)
 * @param radius Radius of the sphere
 * @returns Vector3 position
 */
export function latLonToVector3(
  lat: number,
  lon: number,
  radius: number = 1
): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);

  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);

  return new THREE.Vector3(x, y, z);
}

/**
 * Convert 3D Cartesian coordinates to latitude/longitude
 * @param vector Vector3 position on sphere
 * @returns {lat, lon} in degrees
 */
export function vector3ToLatLon(vector: THREE.Vector3): {
  lat: number;
  lon: number;
} {
  const normalized = vector.clone().normalize();
  const lat = 90 - Math.acos(normalized.y) * (180 / Math.PI);
  const lon = ((270 + Math.atan2(normalized.x, normalized.z) * (180 / Math.PI)) % 360) - 180;

  return { lat, lon };
}

/**
 * Calculate great circle path between two points on a sphere
 * @param start Starting lat/lon
 * @param end Ending lat/lon
 * @param steps Number of interpolation steps
 * @param radius Sphere radius
 * @returns Array of Vector3 positions along the path
 */
export function calculateGreatCirclePath(
  start: { lat: number; lon: number },
  end: { lat: number; lon: number },
  steps: number = 50,
  radius: number = 1
): THREE.Vector3[] {
  const startVec = latLonToVector3(start.lat, start.lon, radius);
  const endVec = latLonToVector3(end.lat, end.lon, radius);

  const path: THREE.Vector3[] = [];
  
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    // Spherical linear interpolation (slerp)
    const interpolated = new THREE.Vector3().lerpVectors(startVec, endVec, t);
    interpolated.normalize().multiplyScalar(radius);
    path.push(interpolated);
  }

  return path;
}

/**
 * Calculate distance between two points on a sphere (great circle distance)
 * @param start Starting lat/lon
 * @param end Ending lat/lon
 * @param radius Sphere radius
 * @returns Distance along the sphere surface
 */
export function calculateGreatCircleDistance(
  start: { lat: number; lon: number },
  end: { lat: number; lon: number },
  radius: number = 1
): number {
  const startVec = latLonToVector3(start.lat, start.lon, radius);
  const endVec = latLonToVector3(end.lat, end.lon, radius);
  
  const angle = startVec.angleTo(endVec);
  return angle * radius;
}

/**
 * Get a location name from coordinates using reverse geocoding
 * This is a placeholder - in production, use a geocoding API
 */
export async function getLocationName(lat: number, lon: number): Promise<string> {
  // TODO: Integrate with a geocoding service like Mapbox or Google Maps
  // For now, return coordinates
  return `${lat.toFixed(2)}°, ${lon.toFixed(2)}°`;
}

/**
 * Popular travel destinations with their coordinates
 */
export const POPULAR_DESTINATIONS = [
  { name: "Bucharest, Romania", lat: 44.4268, lon: 26.1025}, 
  { name: "Tbilisi, Georgia", lat: 41.7151, lon: 44.8271 },
  { name: "Chefchaouen, Morocco", lat: 35.1689, lon: -5.2636 },
  { name: "Luang Prabang, Laos", lat: 19.8845, lon: 102.1347 },
  { name: "Pokhara, Nepal", lat: 28.2096, lon: 83.9856 },
  { name: "Valparaíso, Chile", lat: -33.0472, lon: -71.6127 },
  { name: "Quebec City, Canada", lat: 46.8139, lon: -71.2080 },
  { name: "Perth, Australia", lat: -31.9505, lon: 115.8605 },
  { name: "Mostar, Bosnia and Herzegovina", lat: 43.3438, lon: 17.8078 },
  { name: "Galle, Sri Lanka", lat: 6.0535, lon: 80.2210 },
  { name: "Mendoza, Argentina", lat: -32.8895, lon: -68.8458 },
  { name: "Montpellier, France", lat: 43.6108, lon: 3.8767 },
];

