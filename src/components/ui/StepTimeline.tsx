import type { ProcessStep } from "@/content/process";

export function StepTimeline({
  steps,
  compact = false,
}: {
  steps: readonly ProcessStep[];
  compact?: boolean;
}) {
  return (
    <ol className={compact ? "grid gap-4 sm:grid-cols-2 lg:grid-cols-4" : "space-y-5"}>
      {steps.map((step, index) => (
        <li
          key={step.id}
          className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 rounded-box border border-base-300 bg-base-100 p-5"
        >
          <span
            aria-hidden="true"
            className="grid size-9 place-items-center rounded-full bg-primary/10 font-bold text-primary tabular-nums"
          >
            {index + 1}
          </span>
          <div>
            <h3 className="font-display text-lg font-bold">{step.title}</h3>
            <p className="mt-2 leading-relaxed text-base-content/80">{step.summary}</p>

            {!compact && (
              <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
                <div>
                  <dt className="font-semibold">What you do</dt>
                  <dd className="mt-1 text-base-content/75">{step.client}</dd>
                </div>
                <div>
                  <dt className="font-semibold">What we do</dt>
                  <dd className="mt-1 text-base-content/75">{step.team}</dd>
                </div>
                <div>
                  <dt className="font-semibold">Timing</dt>
                  <dd className="mt-1 text-base-content/75">{step.timing}</dd>
                </div>
              </dl>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}