import { VIKING_CRUISE_URL } from "../config";
import type { TripStage } from "../types";
import { HeaderImageRow } from "./HeaderImageRow";

type HeaderProps = {
  stage?: TripStage;
};

export function Header({ stage }: HeaderProps) {
  return (
    <header className="border-b border-stone-200 bg-white/90 px-4 py-6 backdrop-blur sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-medium uppercase tracking-wider text-amber-700">
          Wedding Anniversary Trip 2026
        </p>
        <h1 className="mt-1 font-serif text-2xl font-bold text-stone-900 sm:text-3xl">
          From Ancient Mediterranean Treasures to Amsterdam
        </h1>
        <a
          href={VIKING_CRUISE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-block text-sm text-amber-700 underline decoration-amber-300 underline-offset-2 hover:text-amber-900"
        >
          Viking cruise details
        </a>
        {stage && <HeaderImageRow stage={stage} />}
      </div>
    </header>
  );
}
