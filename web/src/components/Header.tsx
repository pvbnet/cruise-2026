import {
  GOOGLE_DIARY_CSV_URL,
  GOOGLE_FORM_URL,
  GOOGLE_PHOTOS_ALBUMS,
} from "../config";
import type { TripStage } from "../types";
import { HeaderImageRow } from "./HeaderImageRow";

const buttonClass =
  "inline-flex items-center rounded-full bg-amber-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-amber-700";

type HeaderProps = {
  stage?: TripStage;
  onOpenTravelLog: () => void;
};

export function Header({ stage, onOpenTravelLog }: HeaderProps) {
  const albums = GOOGLE_PHOTOS_ALBUMS.filter((album) => album.href);
  const showTravelLog = Boolean(GOOGLE_DIARY_CSV_URL || GOOGLE_FORM_URL);
  const showActions = albums.length > 0 || showTravelLog;

  return (
    <header className="border-b border-stone-200 bg-white/90 px-4 py-6 backdrop-blur sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-medium uppercase tracking-wider text-amber-700">
          Travel Log - Wedding Anniversary 2026
        </p>
        <h1 className="mt-1 font-serif text-2xl font-bold text-stone-900 sm:text-3xl">
          From Ancient Mediterranean Treasures to Amsterdam
        </h1>
        {showActions && (
          <div className="mt-4 flex flex-wrap gap-2">
            {albums.map((album) => (
              <a
                key={album.href}
                href={album.href}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClass}
              >
                {albums.length === 1 ? "Photos" : album.label}
              </a>
            ))}
            {showTravelLog && (
              <button
                type="button"
                onClick={onOpenTravelLog}
                className={buttonClass}
              >
                Travel Log
              </button>
            )}
          </div>
        )}
        {stage && <HeaderImageRow stage={stage} />}
      </div>
    </header>
  );
}
