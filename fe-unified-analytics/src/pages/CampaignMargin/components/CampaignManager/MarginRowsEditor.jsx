/* eslint-disable react/prop-types -- internal table editor */
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Trash2, Plus } from "lucide-react";
import { createEmptyDraftRow } from "./marginRowsDraftUtils";

/**
 * @param {{ margins: object[], onChange: (rows: object[]) => void }} props
 */
export function MarginRowsEditor({ margins, onChange }) {
  const rows = Array.isArray(margins) ? margins : [];

  const updateRow = (localId, patch) => {
    onChange(rows.map((r) => (r.localId === localId ? { ...r, ...patch } : r)));
  };

  const removeRow = (localId) => {
    onChange(rows.filter((r) => r.localId !== localId));
  };

  const addRow = () => {
    onChange([...rows, createEmptyDraftRow()]);
  };

  return (
    <div className="space-y-2">
      <div className="overflow-x-auto rounded-md border border-border">
        <table className="w-full min-w-[520px] text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/40 text-left text-xs text-muted-foreground">
              <th className="px-2 py-2 font-medium">Margin %</th>
              <th className="px-2 py-2 font-medium">Start</th>
              <th className="px-2 py-2 font-medium">End (exclusive)</th>
              <th className="w-10 px-2 py-2 font-medium" />
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((row) => (
              <tr key={row.localId}>
                <td className="p-1 align-middle">
                  <Input
                    type="number"
                    min={0}
                    max={100}
                    step={0.1}
                    className="h-8 bg-background"
                    value={row.value}
                    onChange={(e) => updateRow(row.localId, { value: e.target.value })}
                    aria-label="Margin percent"
                  />
                </td>
                <td className="p-1 align-middle">
                  <Input
                    type="date"
                    className="h-8 bg-background"
                    value={row.startDate}
                    onChange={(e) => updateRow(row.localId, { startDate: e.target.value })}
                    aria-label="Start date"
                  />
                </td>
                <td className="p-1 align-middle">
                  <Input
                    type="date"
                    className="h-8 bg-background"
                    value={row.endDate || ""}
                    onChange={(e) =>
                      updateRow(row.localId, {
                        endDate: e.target.value,
                      })
                    }
                    aria-label="End date exclusive, leave empty for open-ended"
                  />
                </td>
                <td className="p-1 align-middle">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 shrink-0 text-muted-foreground hover:text-destructive"
                    onClick={() => removeRow(row.localId)}
                    disabled={rows.length <= 1}
                    aria-label="Remove row"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={addRow}
          className="bg-background"
        >
          <Plus className="mr-1 h-4 w-4" />
          Add row
        </Button>
        <p className="text-xs text-muted-foreground">
          End is exclusive <code className="rounded bg-muted px-1">[start, end)</code>. Empty end =
          from start onward. Gaps use default margin.
        </p>
      </div>
    </div>
  );
}
