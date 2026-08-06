import type { Activity } from "../types";

type ActivityListProps = {
  activities: Activity[];
};

export function ActivityList({ activities }: ActivityListProps) {
  if (activities.length === 0) {
    return (
      <p className="text-sm italic text-stone-500">No scheduled activities.</p>
    );
  }

  return (
    <ul className="space-y-3">
      {activities.map((activity, index) => (
        <li key={index} className="flex gap-3 text-sm leading-relaxed">
          <span className="min-w-[12.5rem] shrink-0 whitespace-nowrap font-medium tabular-nums text-amber-800">
            {activity.time ?? ""}
          </span>
          <span className="text-stone-700">
            {activity.href ? (
              <a
                href={activity.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-800 underline decoration-amber-300 underline-offset-2 hover:text-amber-950"
              >
                {activity.label}
              </a>
            ) : (
              activity.label
            )}
          </span>
        </li>
      ))}
    </ul>
  );
}
