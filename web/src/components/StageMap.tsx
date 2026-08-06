import { getMarker, MAP_IMAGES } from "../data/mapMarkers";
import type { MapId } from "../types";

type StageMapProps = {
  mapId: MapId;
  highlightKey?: string;
  compact?: boolean;
};

export function StageMap({ mapId, highlightKey, compact }: StageMapProps) {
  const marker =
    highlightKey !== undefined ? getMarker(mapId, highlightKey) : undefined;

  const dotSize = compact ? "h-3.5 w-3.5" : "h-5 w-5";
  const labelTop = compact ? "top-5" : "top-6";
  const labelClass = compact
    ? "text-[10px] px-1.5 py-0.5"
    : "text-xs px-2 py-0.5";

  return (
    <div className={compact ? "w-full max-w-full lg:max-w-[300px]" : "mx-auto w-3/4"}>
      <div className="relative aspect-[2/1] w-full overflow-hidden rounded-xl border border-stone-200 shadow-inner">
        <img
          src={MAP_IMAGES[mapId]}
          alt="Trip map"
          className="h-full w-full object-cover"
        />
        {marker && (
          <div
            className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
            style={{ left: marker.left, top: marker.top }}
            aria-hidden
          >
            <span className={`relative flex ${dotSize}`}>
              <span
                className={`absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-60`}
              />
              <span
                className={`relative inline-flex ${dotSize} rounded-full border-2 border-white bg-amber-500 shadow-lg shadow-amber-500/50`}
              />
            </span>
            <span
              className={`absolute left-1/2 ${labelTop} -translate-x-1/2 whitespace-nowrap rounded-md bg-stone-900/85 font-medium text-white ${labelClass}`}
            >
              {marker.label}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
