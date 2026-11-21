import { formatDate } from "@/lib/format";
import type { Inspection } from "@/lib/types";

type InspectionEvidenceProps = {
  restaurantId: string;
  inspections: Inspection[];
  synthetic: boolean;
};

const cityDataset = "https://data.cityofnewyork.us/resource/43nn-pn8j.json";

function cityRowsUrl(restaurantId: string, inspection: Inspection) {
  if (
    !/^\d{8}$/.test(restaurantId) ||
    !/^\d{4}-\d{2}-\d{2}$/.test(inspection.date) ||
    inspection.id !== `${restaurantId}-${inspection.date}`
  ) {
    return null;
  }

  const query = new URLSearchParams({
    camis: restaurantId,
    inspection_date: `${inspection.date}T00:00:00.000`
  });
  return `${cityDataset}?${query.toString()}`;
}

export default function InspectionEvidence({
  restaurantId,
  inspections,
  synthetic
}: InspectionEvidenceProps) {
  if (!inspections.length) {
    return null;
  }

  const latestFirst = [...inspections].sort((a, b) =>
    b.date.localeCompare(a.date)
  );

  return (
    <section
      aria-labelledby="inspection-evidence-heading"
      className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm"
    >
      <h2 id="inspection-evidence-heading" className="text-lg font-bold text-ink">
        Inspection evidence
      </h2>
      <p className="mt-1 text-sm leading-6 text-ink/70">
        {synthetic
          ? "Explore the fields behind each fictional demo cycle."
          : "These values come from Sano’s extract. The linked city query can show multiple rows for the same date, and the city may have updated them since the extract."}
      </p>
      <ul className="mt-4 space-y-2">
        {latestFirst.map((inspection) => {
          const sourceUrl = synthetic ? null : cityRowsUrl(restaurantId, inspection);
          const date = formatDate(inspection.date);

          return (
            <li key={inspection.id}>
              <details className="rounded-md bg-oat px-3">
                <summary className="cursor-pointer rounded py-3 text-sm font-bold text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-moss">
                  {date} · Grade {inspection.grade} · {inspection.score} points
                </summary>
                <dl className="space-y-2 pb-3 text-sm text-ink/75">
                  <div>
                    <dt className="font-bold text-ink">Critical findings in extract</dt>
                    <dd>{inspection.criticalCount}</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-ink">Violation codes in extract</dt>
                    <dd>{inspection.violationCodes.join(", ") || "No codes listed"}</dd>
                  </div>
                </dl>
                {sourceUrl ? (
                  <a
                    href={sourceUrl}
                    className="mb-3 inline-block rounded text-sm font-bold text-moss underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-moss"
                  >
                    Open city dataset rows for {date}
                  </a>
                ) : null}
              </details>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
