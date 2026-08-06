import type { TripStage } from "../types";
import { StageMap } from "./StageMap";

type HeaderImageRowProps = {
  stage: TripStage;
};

type HeaderPhotoProps = {
  src: string;
  alt: string;
  className?: string;
};

function HeaderPhoto({ src, alt, className }: HeaderPhotoProps) {
  return (
    <div className={`w-full max-w-[300px] ${className ?? ""}`}>
      <div className="relative aspect-[2/1] w-full overflow-hidden rounded-xl border border-stone-200 bg-stone-100 shadow-inner">
        <img src={src} alt={alt} className="h-full w-full object-cover" />
      </div>
    </div>
  );
}

export function HeaderImageRow({ stage }: HeaderImageRowProps) {
  return (
    <div className="mt-4 flex flex-wrap items-start gap-4">
      <StageMap
        mapId={stage.mapId}
        highlightKey={stage.mapHighlight}
        compact
      />
      <HeaderPhoto
        className="hidden lg:block"
        src="/assets/illuminated-parthenon-athens.jpg"
        alt="Illuminated Parthenon at night, Athens"
      />
      <HeaderPhoto
        className="hidden lg:block"
        src="/assets/sunrise-mosques-istanbul.jpg"
        alt="Sunrise over mosques on the Istanbul waterfront"
      />
    </div>
  );
}
