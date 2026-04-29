/* eslint-disable react/prop-types -- campaign add modal; props from parent */
import { useState, useEffect, useRef } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../../components/ui/dialog";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { format } from "date-fns";
import { validateCampaignNameClientSegment } from "../../campaignNameValidators";
import { MarginRowsEditor } from "./MarginRowsEditor";
import { createEmptyDraftRow, draftRowsToApiMargins } from "./marginRowsDraftUtils";
import { validateMarginsTimeline } from "./marginTimelineValidation";

function initialMarginRows() {
  return [
    createEmptyDraftRow({
      value: "",
      startDate: format(new Date(), "yyyy-MM-dd"),
      endDate: "",
    }),
  ];
}

export function AddCampaignModal({ open, onOpenChange, onSave, clientId, expectedClientName }) {
  const [campaignName, setCampaignName] = useState("");
  const [marginRows, setMarginRows] = useState(initialMarginRows);
  const [errors, setErrors] = useState({});
  const [timelineMessages, setTimelineMessages] = useState([]);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (open && !wasOpenRef.current) {
      setCampaignName("");
      setMarginRows(initialMarginRows());
      setErrors({});
      setTimelineMessages([]);
    }
    wasOpenRef.current = open;
  }, [open]);

  const validateForm = () => {
    const newErrors = {};
    const trimmedName = campaignName.trim();
    if (!trimmedName) {
      newErrors.name = "Please enter a campaign name";
    } else {
      const segmentErr = validateCampaignNameClientSegment(trimmedName, expectedClientName);
      if (segmentErr) {
        newErrors.name = segmentErr;
      }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    setTimelineMessages([]);
    if (!validateForm()) return;

    const { ok, messages } = validateMarginsTimeline(marginRows);
    if (!ok) {
      setTimelineMessages(messages);
      return;
    }

    onSave({
      clientId,
      campaigns: [
        {
          campaign: campaignName.trim(),
          margins: draftRowsToApiMargins(marginRows),
        },
      ],
    });

    setCampaignName("");
    setMarginRows(initialMarginRows());
    setErrors({});
    setTimelineMessages([]);
    onOpenChange(false);
  };

  const handleCancel = () => {
    setCampaignName("");
    setMarginRows(initialMarginRows());
    setErrors({});
    setTimelineMessages([]);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto border border-border bg-card">
        <DialogHeader>
          <DialogTitle className="text-foreground">Add New Campaign</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="campaign-name" className="text-sm font-medium text-foreground">
              Campaign Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="campaign-name"
              type="text"
              placeholder="e.g. Joveo | Cielo | Inova Health | Google | Display"
              value={campaignName}
              onChange={(e) => setCampaignName(e.target.value)}
              className={`bg-background ${errors.name ? "border-destructive" : ""}`}
            />
            {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
            {expectedClientName ? (
              <p className="text-xs text-muted-foreground">
                The 3rd <code className="rounded bg-muted px-1">|</code>-separated block must be:{" "}
                <span className="font-medium text-foreground">{expectedClientName}</span>
              </p>
            ) : (
              <p className="text-xs text-muted-foreground">
                Use at least three segments separated by{" "}
                <code className="rounded bg-muted px-1">|</code>; the 3rd must match the selected
                client name.
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium text-foreground">Margins</Label>
            <p className="text-xs text-muted-foreground">
              Add one or more margin periods. Same rules as bulk update: exclusive end date, gaps
              allowed (default margin), at most one open-ended row (latest start).
            </p>
            <MarginRowsEditor margins={marginRows} onChange={setMarginRows} />
          </div>

          {timelineMessages.length > 0 && (
            <div
              className="rounded-md border border-destructive/50 bg-destructive/10 px-3 py-2 text-sm text-destructive"
              role="alert"
            >
              <p className="font-medium text-foreground">Fix margins and try again:</p>
              <ul className="mt-1 list-inside list-disc">
                {timelineMessages.map((m, i) => (
                  <li key={i}>{m}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <DialogFooter className="space-x-2">
          <Button variant="outline" onClick={handleCancel} className="bg-background hover:bg-muted">
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            className="bg-primary text-primary-foreground hover:bg-primary-hover"
          >
            Add Campaign
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
