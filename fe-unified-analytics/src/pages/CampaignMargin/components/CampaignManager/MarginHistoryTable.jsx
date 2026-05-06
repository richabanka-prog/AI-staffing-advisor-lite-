/* eslint-disable react/prop-types -- CampaignMargin internal component props */
import { useMemo } from "react";
import { format } from "date-fns";
import { expandMarginsWithDefault } from "./marginHistoryUtils";

function formatMarginDate(value) {
  if (value == null) return "—";
  const d = new Date(value);
  return Number.isFinite(d.getTime()) ? format(d, "MMM d, yyyy") : "—";
}

function startDateSortValue(value) {
  if (value == null) return 0;
  const t = new Date(value).getTime();
  return Number.isFinite(t) ? t : 0;
}

function sortMarginsByStartDateDesc(margins) {
  return [...margins].sort((a, b) => {
    const ta = startDateSortValue(a.startDate);
    const tb = startDateSortValue(b.startDate);
    return tb - ta;
  });
}

/**
 * Renders the margin history grid used in the campaign table and margin modal.
 */
export function MarginHistoryTable({ margins, rowKeyPrefix = "margin", className = "" }) {
  const sortedMargins = useMemo(() => {
    const raw = Array.isArray(margins) ? margins : [];
    const expanded = expandMarginsWithDefault(raw, 30);
    return sortMarginsByStartDateDesc(expanded);
  }, [margins]);

  if (sortedMargins.length === 0) return null;

  return (
    <div
      className={["rounded-md border border-border bg-card", className].filter(Boolean).join(" ")}
    >
      <div className="border-b border-border px-3 py-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
        Margin history
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left text-xs text-muted-foreground">
              <th className="px-3 py-2 font-medium">Margin %</th>
              <th className="px-3 py-2 font-medium">Start</th>
              <th className="px-3 py-2 font-medium">End</th>
              <th className="px-3 py-2 font-medium">Source</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-table-border">
            {sortedMargins.map((entry, idx) => (
              <tr key={`${rowKeyPrefix}-margin-${idx}`}>
                <td className="px-3 py-2 text-foreground">
                  {entry.value != null ? `${entry.value}%` : "—"}
                </td>
                <td className="px-3 py-2 text-muted-foreground">
                  {formatMarginDate(entry.startDate)}
                </td>
                <td className="px-3 py-2 text-muted-foreground">
                  {entry.endDate != null && entry.endDate !== ""
                    ? formatMarginDate(entry.endDate)
                    : "—"}
                </td>
                <td className="px-3 py-2 text-muted-foreground">
                  {String(entry.source ?? "USER").toUpperCase() === "SYSTEM" ? "SYSTEM" : "USER"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
