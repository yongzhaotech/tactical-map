import type { RgbaColor } from "../types";

export const ICON_MAPPING = {
  airplane: {
    x: 0,
    y: 0,
    width: 64,
    height: 64,
    anchorX: 32,
    anchorY: 32,
    mask: true,
  },
};

export const GEOFENCE_FILL: RgbaColor = [59, 130, 246, 30];

export const GEOFENCE_LINE: RgbaColor = [59, 130, 246, 200];

export const DRONE_ACTIVE: RgbaColor = [239, 68, 68, 255];

export const DRONE_STALE: RgbaColor = [148, 163, 184, 200];

export const BOUNDS = {
  minLon: -80.16,
  maxLon: -78.32,
  minLat: 43.29,
  maxLat: 44.52,
};

export const GEOFENCE_POLYGON = [
  [
    [BOUNDS.minLon, BOUNDS.minLat],
    [BOUNDS.maxLon, BOUNDS.minLat],
    [BOUNDS.maxLon, BOUNDS.maxLat],
    [BOUNDS.minLon, BOUNDS.maxLat],
  ],
];

export const MAX_TRAIL_POINTS = 75; // ~4 seconds of history at 50Hz so trails extend past the tail
export const TRAIL_ACTIVE: RgbaColor = [59, 130, 246, 200];
export const TRAIL_STALE: RgbaColor = [100, 116, 139, 140];
export const DRONE_SELECTED: RgbaColor = [0, 0, 255, 255]; // Bright blue highlight
export const TRAIL_SELECTED: RgbaColor = [34, 211, 238, 255]; // Bright cyan trail
