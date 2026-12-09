import type { ReactNode } from "react";

export type ComparisonColumn = {
  id: string;
  label: string;
  highlighted?: boolean;
};

export type ComparisonRow = {
  label: string;
  values: Readonly<Record<string, ReactNode>>;
};

export function ComparisonTable({
  caption,
  rowHeader = "Feature",
  columns,
  rows,
}: {
  caption: string;
  rowHeader?: string;
  columns: readonly ComparisonColumn[];
  rows: readonly ComparisonRow[];
}) {
  return (
    <div
      role="region"
      aria-label={caption}
      tabIndex={0}
      className="overflow-x-auto rounded-box border border-base-300 bg-base-100"
    >
      <table className="table min-w-max sm:min-w-full">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            <th scope="col" className="bg-base-200">{rowHeader}</th>
            {columns.map((column) => (
              <th
                key={column.id}
                scope="col"
                className={column.highlighted ? "bg-primary/10 text-primary" : "bg-base-200"}
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="hover:bg-base-200">
              <th scope="row" className="font-semibold">{row.label}</th>
              {columns.map((column) => (
                <td
                  key={column.id}
                  className={column.highlighted ? "max-w-xs bg-primary/5" : "max-w-xs"}
                >
                  {row.values[column.id] ?? "—"}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}