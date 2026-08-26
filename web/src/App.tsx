import { useEffect, useState } from "react";
import { VIKING_CRUISE_URL } from "./config";
import { getStageById } from "./data/tripStages";
import { getCurrentStageId } from "./hooks/useCurrentStage";
import { Header } from "./components/Header";
import { Timeline } from "./components/Timeline";
import { DayPanel } from "./components/DayPanel";
import { TravelLogPage } from "./components/TravelLogPage";

export default function App() {
  const currentStageId = getCurrentStageId();
  const [selectedStageId, setSelectedStageId] = useState(currentStageId);
  const [mobilePanelOpen, setMobilePanelOpen] = useState(false);
  const [view, setView] = useState<"itinerary" | "travel-log">("itinerary");

  useEffect(() => {
    setSelectedStageId(currentStageId);
  }, [currentStageId]);

  const selectedStage = getStageById(selectedStageId);

  const handleSelect = (id: string) => {
    setSelectedStageId(id);
    setMobilePanelOpen(true);
  };

  return (
    <div className="min-h-screen bg-stone-50">
      <Header
        stage={selectedStage}
        onOpenTravelLog={() => setView("travel-log")}
      />

      {view === "travel-log" ? (
        <TravelLogPage onBack={() => setView("itinerary")} />
      ) : (
        <>
          <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
            <h2 className="font-serif text-xl font-bold text-stone-900 sm:text-2xl">
              Itinerary
            </h2>
            <a
              href={VIKING_CRUISE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 mb-4 inline-block text-sm text-amber-700 underline decoration-amber-300 underline-offset-2 hover:text-amber-900"
            >
              Viking cruise details
            </a>
            <div className="lg:grid lg:grid-cols-[minmax(0,280px)_1fr] lg:gap-8 lg:items-start">
              {/* Timeline column */}
              <section
                data-timeline-scroll
                className="lg:sticky lg:top-6 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto lg:pr-2"
              >
                <Timeline
                  currentStageId={currentStageId}
                  selectedStageId={selectedStageId}
                  onSelect={handleSelect}
                />
              </section>

              {/* Desktop panel */}
              <section className="mt-6 hidden lg:mt-0 lg:block lg:max-h-[calc(100vh-8rem)] lg:min-h-[calc(100vh-8rem)]">
                {selectedStage && <DayPanel stage={selectedStage} />}
              </section>
            </div>
          </main>

          {/* Mobile bottom sheet */}
          {selectedStage && (
            <>
              {!mobilePanelOpen && (
                <button
                  type="button"
                  className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2 rounded-full bg-amber-600 px-5 py-3 text-sm font-medium text-white shadow-lg lg:hidden"
                  onClick={() => setMobilePanelOpen(true)}
                >
                  View day details
                </button>
              )}

              {mobilePanelOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40 bg-black/30 lg:hidden"
                    onClick={() => setMobilePanelOpen(false)}
                    aria-hidden
                  />
                  <div className="fixed inset-x-0 bottom-0 z-50 flex h-[75vh] max-h-[75vh] flex-col overflow-hidden lg:hidden">
                    <DayPanel
                      stage={selectedStage}
                      onClose={() => setMobilePanelOpen(false)}
                      isMobile
                    />
                  </div>
                </>
              )}
            </>
          )}
        </>
      )}
    </div>
  );
}
