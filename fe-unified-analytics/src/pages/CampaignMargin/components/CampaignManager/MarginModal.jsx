/* eslint-disable react/prop-types -- campaign margin modal; props shaped by parent */
import { useState, useEffect, useCallback, useRef } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../../components/ui/dialog";
import { Button } from "../../components/ui/button";
import { Label } from "../../components/ui/label";
import { format } from "date-fns";
import { MarginRowsEditor } from "./MarginRowsEditor";
import {
  marginsToDraftRows,
  createEmptyDraftRow,
  draftRowsToApiMargins,
  cloneDraftRows,
  appendChainedMarginSegments,
} from "./marginRowsDraftUtils";
import { validateMarginsTimeline } from "./marginTimelineValidation";

function buildInitialDrafts(selectedCampaigns) {
  /** @type {Record<string, { margins: ReturnType<typeof marginsToDraftRows> }>} */
  const out = {};
  for (const c of selectedCampaigns) {
    let margins = marginsToDraftRows(c.margins);
    if (margins.length === 0) {
      margins = [
        createEmptyDraftRow({
          value:
            c.currentMargin != null && c.currentMargin !== undefined ? String(c.currentMargin) : "",
          startDate: format(new Date(), "yyyy-MM-dd"),
          endDate: "",
        }),
      ];
    }
    out[c.campaign] = { margins };
  }
  return out;
}

function makeTemplateSeed() {
  return [
    createEmptyDraftRow({
      startDate: format(new Date(), "yyyy-MM-dd"),
      endDate: "",
      value: "",
    }),
  ];
}

export function MarginModal({ open, onOpenChange, selectedCampaigns, onSave }) {
  const [drafts, setDrafts] = useState({});
  const [templateRows, setTemplateRows] = useState(() => makeTemplateSeed());
  const [bulkApplyError, setBulkApplyError] = useState("");
  /** @type {[Array<{ campaign: string, messages: string[] }>, Function]} */
  const [validationErrors, setValidationErrors] = useState([]);
  const wasOpenRef = useRef(false);
  const draftsRef = useRef(drafts);

  draftsRef.current = drafts;

  useEffect(() => {
    if (open && !wasOpenRef.current) {
      setDrafts(buildInitialDrafts(selectedCampaigns));
      setTemplateRows(makeTemplateSeed());
      setValidationErrors([]);
      setBulkApplyError("");
    }
    wasOpenRef.current = open;
  }, [open, selectedCampaigns]);

  const setCampaignMargins = useCallback((campaignKey, margins) => {
    setDrafts((prev) => ({
      ...prev,
      [campaignKey]: { margins },
    }));
  }, []);

  const handleReplaceAllFromTemplate = useCallback(() => {
    const { ok, messages } = validateMarginsTimeline(templateRows);
    if (!ok) {
      setBulkApplyError(messages.join(" "));
      return;
    }
    setDrafts((prev) => {
      const next = { ...prev };
      for (const c of selectedCampaigns) {
        next[c.campaign] = { margins: cloneDraftRows(templateRows) };
      }
      return next;
    });
    setBulkApplyError("");
    setValidationErrors([]);
  }, [selectedCampaigns, templateRows]);

  const handleAppendTemplateToAll = useCallback(() => {
    const t = validateMarginsTimeline(templateRows);
    if (!t.ok) {
      setBulkApplyError(t.messages.join(" "));
      return;
    }

    const prev = draftsRef.current;
    const failures = [];
    const next = { ...prev };

    for (const c of selectedCampaigns) {
      const existing = prev[c.campaign]?.margins ?? [];
      const merged = appendChainedMarginSegments(existing, templateRows);
      const v = validateMarginsTimeline(merged);
      if (!v.ok) {
        failures.push({ campaign: c.campaign, messages: v.messages });
      } else {
        next[c.campaign] = { margins: merged };
      }
    }

    if (failures.length > 0) {
      setValidationErrors(failures);
      setBulkApplyError(
        `Could not append for ${failures.length} campaign(s). Adjust template dates or fix per-campaign timelines.`
      );
      return;
    }

    setDrafts(next);
    setValidationErrors([]);
    setBulkApplyError("");
  }, [selectedCampaigns, templateRows]);

  const handleSave = () => {
    const campaignsPayload = [];
    const errorsByCampaign = [];

    for (const c of selectedCampaigns) {
      const entry = drafts[c.campaign];
      const rows = entry?.margins ?? [];
      const { ok, messages } = validateMarginsTimeline(rows);
      if (!ok) {
        errorsByCampaign.push({ campaign: c.campaign, messages });
        continue;
      }
      campaignsPayload.push({
        campaign: c.campaign,
        margins: draftRowsToApiMargins(rows),
      });
    }

    if (errorsByCampaign.length > 0) {
      setValidationErrors(errorsByCampaign);
      return;
    }

    setValidationErrors([]);
    onSave({ campaigns: campaignsPayload });
    onOpenChange(false);
  };

  const handleCancel = () => {
    setValidationErrors([]);
    setBulkApplyError("");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto border border-border bg-card">
        <DialogHeader>
          <DialogTitle className="text-foreground">Set / Update Margins</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <p className="text-sm text-muted-foreground">
            Edit margin history per campaign. Save sends the full margin list for each selected
            campaign.
          </p>

          <div className="space-y-3 rounded-md border border-border bg-muted/30 p-3">
            <div className="space-y-1">
              <Label className="text-sm font-medium text-foreground">
                Template (all selected campaigns)
              </Label>
              <p className="text-xs text-muted-foreground">
                <span className="font-medium text-foreground">Replace all</span> overwrites each
                campaign&apos;s rows with this template.{" "}
                <span className="font-medium text-foreground">Append to all</span> uses the{" "}
                <span className="font-medium text-foreground">
                  first template row&apos;s start date
                </span>{" "}
                as the bridge: existing rows starting on or after that date are removed, the last
                kept row&apos;s end date is set to that start, then all template rows are appended
                (half-open <code className="rounded bg-muted px-0.5">[start, end)</code>).
              </p>
            </div>
            <MarginRowsEditor margins={templateRows} onChange={setTemplateRows} />
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={handleReplaceAllFromTemplate}
              >
                Replace all with template
              </Button>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={handleAppendTemplateToAll}
              >
                Append template to all
              </Button>
            </div>
            {bulkApplyError ? (
              <p className="text-sm text-destructive" role="alert">
                {bulkApplyError}
              </p>
            ) : null}
          </div>

          {validationErrors.length > 0 && (
            <div
              className="rounded-md border border-destructive/50 bg-destructive/10 px-3 py-2 text-sm"
              role="alert"
            >
              <p className="font-medium text-foreground">Fix the following and try again:</p>
              <div className="mt-2 space-y-2">
                {validationErrors.map(({ campaign, messages }) => (
                  <div key={campaign}>
                    <p className="break-words font-medium text-foreground">{campaign}</p>
                    <ul className="mt-1 list-inside list-disc text-destructive">
                      {messages.map((m, i) => (
                        <li key={i}>{m}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-3">
            <Label className="text-sm font-medium text-foreground">
              Selected campaigns ({selectedCampaigns.length})
            </Label>
            <div className="max-h-[min(42vh,22rem)] space-y-4 overflow-y-auto rounded-md border border-border bg-muted/30 p-3">
              {selectedCampaigns.map((campaign) => {
                const currentMargin = campaign?.currentMargin ?? null;
                const block = drafts[campaign.campaign];
                const rows = block?.margins ?? [];

                return (
                  <div
                    key={campaign.campaign}
                    className="space-y-2 rounded border border-border bg-background p-3"
                  >
                    <div className="space-y-1">
                      <span className="break-words text-sm font-medium text-foreground">
                        {campaign.campaign}
                      </span>
                      <div className="text-xs text-muted-foreground">
                        Current (from API):{" "}
                        {currentMargin !== null && currentMargin !== undefined
                          ? `${currentMargin}%`
                          : "—"}
                      </div>
                    </div>
                    <MarginRowsEditor
                      margins={rows}
                      onChange={(next) => setCampaignMargins(campaign.campaign, next)}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <DialogFooter className="space-x-2">
          <Button variant="outline" onClick={handleCancel} className="bg-background hover:bg-muted">
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            className="bg-primary text-primary-foreground hover:bg-primary-hover"
          >
            Save margins
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
