import { CRUISE_MAP_IMAGE, getMarker } from "../data/mapMarkers";
import type { MapOverlay } from "../types";

type StageMapProps = {
  overlay: MapOverlay;
  compact?: boolean;
};

export function StageMap({ overlay, compact }: StageMapProps) {
  const marker =
    overlay.type === "marker"
      ? getMarker(overlay.highlightKey)
      : undefined;

  const dotSize = compact ? "h-3.5 w-3.5" : "h-5 w-5";
  const labelTop = compact ? "top-5" : "top-6";
  const labelClass = compact
    ? "text-[10px] px-1.5 py-0.5"
    : "text-xs px-2 py-0.5";
  const cornerLabelClass = compact ? "text-[10px] px-1.5 py-0.5" : "text-xs px-2 py-1";

  return (
    <div className={compact ? "w-full max-w-full lg:max-w-[300px]" : "mx-auto w-3/4"}>
      <div className="relative aspect-[2/1] w-full overflow-hidden rounded-xl border border-stone-200 shadow-inner">
        <img
          src={CRUISE_MAP_IMAGE}
          alt="Trip map"
          className="h-full w-full object-cover"
        />
        {overlay.type === "corner-label" && (
          <span
            className={`absolute bottom-3 left-3 z-10 rounded-md bg-stone-900/85 font-medium text-white ${cornerLabelClass}`}
          >
            {overlay.text}
          </span>
        )}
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
