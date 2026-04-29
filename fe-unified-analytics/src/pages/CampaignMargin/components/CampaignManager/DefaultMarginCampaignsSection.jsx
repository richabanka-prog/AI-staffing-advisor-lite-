/* eslint-disable react/prop-types -- CampaignMargin internal component props */
import { useEffect, useMemo, useState, useCallback } from "react";
import {
  AlertCircle,
  ChevronDown,
  ChevronRight,
  Info,
  Loader2,
  RefreshCw,
  Search,
} from "lucide-react";
import { Button } from "../../components/ui/button";
import { Checkbox } from "../../components/ui/checkbox";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { format } from "date-fns";
import { MarginRowsEditor } from "./MarginRowsEditor";
import { cloneDraftRows, createEmptyDraftRow, draftRowsToApiMargins } from "./marginRowsDraftUtils";
import { validateMarginsTimeline } from "./marginTimelineValidation";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../../components/ui/tooltip";

function makeDefaultRows() {
  return [createEmptyDraftRow({ startDate: format(new Date(), "yyyy-MM-dd"), endDate: "" })];
}

export function DefaultMarginCampaignsSection({
  rows,
  isLoading,
  isError,
  error,
  onRetry,
  onRefreshList,
  isRefreshListFetching,
  isRefreshListDisabled,
  onAddCampaign,
  isSaving,
}) {
  const [listExpanded, setListExpanded] = useState(false);
  const [templateRows, setTemplateRows] = useState(() => makeDefaultRows());
  const [rowDrafts, setRowDrafts] = useState({});
  const [rowErrors, setRowErrors] = useState({});
  const [batchSelectedIds, setBatchSelectedIds] = useState(() => new Set());
  const [batchFormError, setBatchFormError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const displayRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((r) => r.campaign.toLowerCase().includes(q));
  }, [rows, searchQuery]);

  const rowsForBulkToggle = displayRows;

  useEffect(() => {
    setRowDrafts((prev) => {
      const next = { ...prev };
      for (const r of rows) {
        if (!(r.campaign in next)) {
          next[r.campaign] = makeDefaultRows();
        }
      }
      for (const k of Object.keys(next)) {
        if (!rows.some((r) => r.campaign === k)) delete next[k];
      }
      return next;
    });
    setRowErrors((prev) => {
      const next = { ...prev };
      for (const k of Object.keys(next)) {
        if (!rows.some((r) => r.campaign === k)) delete next[k];
      }
      return next;
    });
    setBatchSelectedIds(new Set(rows.map((r) => r.campaign)));
    setBatchFormError("");
  }, [rows]);

  const setDraftRows = useCallback((campaignKey, margins) => {
    setRowDrafts((prev) => ({
      ...prev,
      [campaignKey]: margins,
    }));
    setRowErrors((prev) => {
      if (!prev[campaignKey]) return prev;
      const next = { ...prev };
      delete next[campaignKey];
      return next;
    });
    setBatchFormError("");
  }, []);

  const handleApplyToAll = useCallback(() => {
    const { ok, messages } = validateMarginsTimeline(templateRows);
    if (!ok) {
      setBatchFormError(messages.join(" "));
      return;
    }
    setRowDrafts((prev) => {
      const next = { ...prev };
      for (const r of rows) {
        next[r.campaign] = cloneDraftRows(templateRows);
      }
      return next;
    });
    setRowErrors({});
    setBatchFormError("");
  }, [rows, templateRows]);

  const allBulkTargetSelected = useMemo(
    () =>
      rowsForBulkToggle.length > 0 &&
      rowsForBulkToggle.every((r) => batchSelectedIds.has(r.campaign)),
    [rowsForBulkToggle, batchSelectedIds]
  );

  const toggleBatchSelectAll = useCallback(() => {
    setBatchFormError("");
    setBatchSelectedIds((prev) => {
      const target = rowsForBulkToggle;
      const allTargetSelected = target.length > 0 && target.every((r) => prev.has(r.campaign));
      const next = new Set(prev);
      if (allTargetSelected) {
        target.forEach((r) => next.delete(r.campaign));
      } else {
        target.forEach((r) => next.add(r.campaign));
      }
      return next;
    });
  }, [rowsForBulkToggle]);

  const toggleBatchRow = useCallback((campaignId) => {
    setBatchFormError("");
    setBatchSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(campaignId)) next.delete(campaignId);
      else next.add(campaignId);
      return next;
    });
  }, []);

  const handleAddBatch = useCallback(() => {
    const selectedRows = rows.filter((r) => batchSelectedIds.has(r.campaign));
    if (selectedRows.length === 0) {
      setBatchFormError("Select at least one campaign to include in the request.");
      return;
    }

    const campaigns = [];
    const errors = {};

    for (const row of selectedRows) {
      const draft = rowDrafts[row.campaign] ?? makeDefaultRows();
      const { ok, messages } = validateMarginsTimeline(draft);
      if (!ok) {
        errors[row.campaign] = messages.join(" ");
        continue;
      }
      campaigns.push({
        campaign: row.campaign,
        margins: draftRowsToApiMargins(draft),
      });
    }

    if (Object.keys(errors).length > 0) {
      setRowErrors((prev) => ({ ...prev, ...errors }));
      setBatchFormError("Fix the issues on highlighted rows, then try again.");
      return;
    }

    setRowErrors({});
    setBatchFormError("");
    onAddCampaign(campaigns);
  }, [rows, batchSelectedIds, rowDrafts, onAddCampaign]);

  const batchSelectedCount = batchSelectedIds.size;

  if (isLoading) {
    return (
      <div className="mb-6 flex items-center justify-between gap-3 rounded-lg border border-border bg-card px-4 py-3 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <Loader2 className="h-4 w-4 shrink-0 animate-spin" aria-hidden />
          Loading campaigns that need a margin…
        </div>
        {onRefreshList ? (
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="h-8 w-8 shrink-0 bg-background"
            title="Refresh list"
            aria-label="Refresh default-margin campaigns list"
            disabled={isRefreshListDisabled}
            onClick={() => onRefreshList()}
          >
            <RefreshCw
              className={`h-4 w-4 ${isRefreshListFetching ? "animate-spin" : ""}`}
              aria-hidden
            />
          </Button>
        ) : null}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="mb-6 rounded-lg border border-destructive/40 bg-destructive/5 px-4 py-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-destructive">
            {error?.message || "Could not load campaigns without margin."}
          </p>
          {onRetry ? (
            <Button type="button" variant="outline" size="sm" onClick={onRetry}>
              Retry
            </Button>
          ) : null}
        </div>
      </div>
    );
  }

  if (!rows?.length) {
    return null;
  }

  return (
    <div className="mb-6 overflow-hidden rounded-lg border border-amber-500/35 bg-amber-500/5">
      <div className="flex flex-wrap items-start gap-2 border-b border-amber-500/20 bg-amber-500/10 px-3 py-2 sm:px-4 sm:py-3">
        <div className="flex min-w-0 flex-1 flex-wrap items-start gap-2 sm:gap-3">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="mt-0.5 h-8 w-8 shrink-0"
            aria-expanded={listExpanded}
            aria-label={
              listExpanded
                ? "Hide default-margin campaign list"
                : "Show default-margin campaign list"
            }
            onClick={() => setListExpanded((e) => !e)}
          >
            {listExpanded ? (
              <ChevronDown className="h-4 w-4 text-foreground" />
            ) : (
              <ChevronRight className="h-4 w-4 text-foreground" />
            )}
          </Button>
          <AlertCircle
            className="mt-1.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-500"
            aria-hidden
          />
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <h2 className="text-sm font-semibold text-foreground">
                Campaigns with activity but no margin set (running on default margin)
              </h2>
              <TooltipProvider delayDuration={200}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button
                      type="button"
                      className="-m-0.5 inline-flex shrink-0 rounded-full p-0.5 normal-case text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                      aria-label="About default margins for these campaigns"
                    >
                      <Info className="h-4 w-4" aria-hidden />
                    </button>
                  </TooltipTrigger>
                  <TooltipContent side="top">
                    These campaigns have activity in the reporting period but no saved margin;
                    reporting uses the default 30%.
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <p className="text-xs text-muted-foreground">
              Configure full margin timelines per row (exclusive end date, gaps allowed). Use{" "}
              <span className="font-medium">Apply to all rows</span> to copy a template to every
              campaign, check rows to include, then submit once.
            </p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2 sm:ml-auto">
          <span className="text-right text-xs font-medium text-muted-foreground">
            {searchQuery.trim() ? `${displayRows.length} shown · ` : ""}
            {rows.length} total
          </span>
          {onRefreshList ? (
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="h-8 w-8 shrink-0 bg-background"
              title="Refresh default-margin campaigns list"
              aria-label="Refresh default-margin campaigns list"
              disabled={isRefreshListDisabled}
              onClick={() => onRefreshList()}
            >
              <RefreshCw
                className={`h-4 w-4 ${isRefreshListFetching ? "animate-spin" : ""}`}
                aria-hidden
              />
            </Button>
          ) : null}
        </div>
      </div>

      {listExpanded ? (
        <div className="flex flex-col gap-3 p-3 sm:p-4">
          <div className="rounded-md border border-border bg-card p-3">
            <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Copy to all rows
            </p>
            <div className="flex flex-col gap-3">
              <MarginRowsEditor
                margins={templateRows}
                onChange={(rows) => {
                  setTemplateRows(rows);
                  setBatchFormError("");
                }}
              />
              <Button
                type="button"
                variant="secondary"
                className="shrink-0"
                disabled={isSaving}
                onClick={handleApplyToAll}
              >
                Apply to all rows
              </Button>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label
              htmlFor="default-margin-campaign-search"
              className="text-xs text-muted-foreground"
            >
              Search by campaign name
            </Label>
            <div className="relative">
              <Search
                className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden
              />
              <Input
                id="default-margin-campaign-search"
                type="search"
                placeholder="Filter list…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-background pl-9"
                disabled={isSaving}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-8 bg-background"
              disabled={isSaving || rowsForBulkToggle.length === 0}
              onClick={toggleBatchSelectAll}
            >
              {allBulkTargetSelected ? "Clear selection" : "Select all"}
            </Button>
            <span className="text-xs text-muted-foreground">
              {batchSelectedCount} campaign{batchSelectedCount !== 1 ? "s" : ""} selected for batch
            </span>
          </div>

          <div className="max-h-[min(22rem,38vh)] min-h-0 flex-1 space-y-3 overflow-y-auto pr-1">
            {displayRows.length === 0 ? (
              <p className="py-6 text-center text-sm text-muted-foreground">
                No campaigns match your search.
              </p>
            ) : null}
            {displayRows.map((row) => {
              const draft = rowDrafts[row.campaign] ?? makeDefaultRows();
              const err = rowErrors[row.campaign];
              const checked = batchSelectedIds.has(row.campaign);

              return (
                <div
                  key={row.campaign}
                  className="rounded-md border border-border bg-background/80 p-3 shadow-sm"
                >
                  <div className="mb-2 flex items-start gap-2">
                    <Checkbox
                      checked={checked}
                      onCheckedChange={() => toggleBatchRow(row.campaign)}
                      disabled={isSaving}
                      aria-label={`Include ${row.campaign} in batch`}
                      className="mt-1"
                    />
                    <p className="min-w-0 flex-1 break-words text-sm font-medium text-foreground">
                      {row.campaign}
                    </p>
                  </div>
                  {row.inClientMarginList === false ? (
                    <p className="mb-2 ml-6 text-xs text-muted-foreground">
                      Not in client margin list yet — add to create it.
                    </p>
                  ) : null}
                  <div className="ml-6">
                    <MarginRowsEditor
                      margins={draft}
                      onChange={(rows) => setDraftRows(row.campaign, rows)}
                    />
                  </div>
                  {err ? <p className="ml-6 mt-2 text-xs text-destructive">{err}</p> : null}
                </div>
              );
            })}
          </div>

          {batchFormError ? <p className="text-sm text-destructive">{batchFormError}</p> : null}

          <div className="flex flex-col gap-2 border-t border-amber-500/20 pt-3 sm:flex-row sm:items-center sm:justify-end">
            <Button
              type="button"
              className="bg-primary text-primary-foreground hover:bg-primary-hover sm:min-w-[14rem]"
              disabled={isSaving || batchSelectedCount === 0}
              onClick={handleAddBatch}
            >
              {isSaving ? "Saving…" : `Add margins for selected (${batchSelectedCount})`}
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
