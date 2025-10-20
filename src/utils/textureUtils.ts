import * as d3 from "d3-geo";

interface Feature {
  type: "Feature";
  properties: {[key: string]: any};
  geometry: {
    type: "Polygon" | "MultiPolygon";
    coordinates: number[][][] | number[][][][];
  };
}

interface FeatureCollection {
  type: "FeatureCollection";
  features: Feature[];
}

interface CreateWorldTextureResult {
  canvas: HTMLCanvasElement;
  pickingCanvas: HTMLCanvasElement;
  colorToCountryMap: Map<string, string>;
}

export async function createWorldTexture(): Promise<CreateWorldTextureResult> {
  const width = 2048;
  const height = 1024;

  // Main canvas for visuals
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");

  // Picking canvas for hover detection
  const pickingCanvas = document.createElement("canvas");
  pickingCanvas.width = width;
  pickingCanvas.height = height;
  const pickingContext = pickingCanvas.getContext("2d");

  if (!context || !pickingContext) {
    throw new Error("Failed to get 2D context from canvas");
  }

  // Fetch country data
  const response = await fetch(
    "https://raw.githubusercontent.com/datasets/geo-countries/master/data/countries.geojson"
  );
  const geoData: FeatureCollection = await response.json();

  // Define projection
  const projection = d3.geoEquirectangular().fitSize([width, height], {
    type: "Sphere",
  });
  const path = d3.geoPath(projection, context);

  // Draw background (oceans)
  context.fillStyle = "#1E293B"; // Dark blue for oceans
  context.fillRect(0, 0, width, height);

  // Draw landmasses
  context.beginPath();
  path(geoData as any);
  context.fillStyle = "#475569"; // A muted green/gray for land
  context.fill();

  // Draw country borders
  context.beginPath();
  path(geoData as any);
  context.strokeStyle = "#94A3B8"; // A light gray for borders
  context.lineWidth = 0.5;
  context.stroke();

  // Draw picking map
  const colorToCountryMap = new Map<string, string>();
  geoData.features.forEach((feature, i) => {
    const r = (i >> 16) & 0xff;
    const g = (i >> 8) & 0xff;
    const b = i & 0xff;
    const color = `rgb(${r},${g},${b})`;
    colorToCountryMap.set(color, feature.properties.ADMIN);

    pickingContext.beginPath();
    path.context(pickingContext)(feature as any);
    pickingContext.fillStyle = color;
    pickingContext.fill();
  });

  return {canvas, pickingCanvas, colorToCountryMap};
}
