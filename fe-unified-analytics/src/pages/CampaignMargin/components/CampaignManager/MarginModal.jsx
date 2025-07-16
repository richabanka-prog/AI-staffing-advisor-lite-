import { useState } from "react";
import { AlertTriangle, Calendar } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "../../components/ui/dialog";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "../../components/ui/popover";
import { Calendar as CalendarComponent } from "../../components/ui/calendar";
import { format } from "date-fns";

export function MarginModal({ open, onOpenChange, selectedCampaigns, onSave }) {
  const [marginPct, setMarginPct] = useState("");
  const [effectiveDate, setEffectiveDate] = useState(new Date());
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    // Validate margin percentage
    const margin = parseFloat(marginPct);
    if (!marginPct || isNaN(margin) || margin < 0 || margin > 100) {
      newErrors.margin = "Please enter a valid margin between 0 and 100";
    }

    // Validate effective date
    if (!effectiveDate) {
      newErrors.date = "Please select an effective date";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const getConflictWarnings = () => {
    const effectiveDateStr = format(effectiveDate, "yyyy-MM-dd");

    return selectedCampaigns.filter(campaign => {
      if (!campaign?.margins) return false;
      return campaign?.margins.some(margin => {
        const startDate = new Date(margin.startDate);
        const startDateStr = format(startDate, "yyyy-MM-dd");
        return startDateStr >= effectiveDateStr
      });
    });
  };

  const handleSave = () => {
    if (!validateForm()) return;

    const margin = parseFloat(marginPct);
    const dateStr = format(effectiveDate, "yyyy-MM-dd");
    const campaigns = selectedCampaigns.map(campaign => campaign.campaign);

    onSave({
      campaigns,
      margin,
      effective_date: dateStr
    });

    // Reset form
    setMarginPct("");
    setEffectiveDate(new Date());
    setErrors({});
    onOpenChange(false);
  };

  const handleCancel = () => {
    setMarginPct("");
    setEffectiveDate(new Date());
    setErrors({});
    onOpenChange(false);
  };

  const conflictCampaigns = getConflictWarnings();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-card border border-border">
        <DialogHeader>
          <DialogTitle className="text-foreground">Set / Update Margin</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Form Inputs */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="margin" className="text-sm font-medium text-foreground">
                Margin % <span className="text-destructive">*</span>
              </Label>
              <Input
                id="margin"
                type="number"
                step="0.1"
                min="0"
                max="100"
                placeholder="e.g. 15.5"
                value={marginPct}
                onChange={(e) => setMarginPct(e.target.value)}
                className={`bg-background ${errors.margin ? "border-destructive" : ""}`}
              />
              {errors.margin && (
                <p className="text-sm text-destructive">{errors.margin}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-medium text-foreground">
                Effective Date <span className="text-destructive">*</span>
              </Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button 
                    variant="outline" 
                    className={`w-full justify-start bg-background ${errors.date ? "border-destructive" : ""}`}
                  >
                    <Calendar className="mr-2 h-4 w-4" />
                    {effectiveDate ? format(effectiveDate, "PPP") : "Pick a date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <CalendarComponent
                    mode="single"
                    selected={effectiveDate}
                    onSelect={(date) => date && setEffectiveDate(date)}
                    initialFocus
                    className="rounded-md border pointer-events-auto"
                  />
                </PopoverContent>
              </Popover>
              {errors.date && (
                <p className="text-sm text-destructive">{errors.date}</p>
              )}
            </div>
          </div>

          {/* Campaign Preview */}
          <div className="space-y-3">
            <Label className="text-sm font-medium text-foreground">
              Selected Campaigns ({selectedCampaigns.length})
            </Label>
            <div className="max-h-64 overflow-y-auto space-y-2 border border-border rounded-md p-3 bg-muted/30">
              {selectedCampaigns.map((campaign) => {
                const currentMargin = campaign?.currentMargin;
                const hasConflict = conflictCampaigns.includes(campaign);

                return (
                  <div 
                    key={campaign.campaign} 
                    className={`flex items-center justify-between p-2 rounded border  gap-2 ${
                      hasConflict ? "border-warning bg-warning/10" : "border-border bg-background"
                    }`}
                  >
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        {hasConflict && <AlertTriangle className="h-4 w-4 text-warning" />}
                        <span className="text-sm font-medium text-foreground">{campaign.campaign}</span>
                      </div>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Current: {currentMargin ? `${currentMargin}%` : "—"}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Conflict Warning */}
          {conflictCampaigns.length > 0 && (
            <div className="p-4 border border-warning bg-warning/10 rounded-md">
              <div className="flex items-start space-x-2">
                <AlertTriangle className="h-5 w-5 text-warning mt-0.5" />
                <div className="space-y-1">
                  <p className="text-sm font-medium text-foreground/80">
                    Margin Override Warning
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {conflictCampaigns.length} campaign{conflictCampaigns.length !== 1 ? 's' : ''} already 
                    have margin{conflictCampaigns.length !== 1 ? 's' : ''} set on or after the chosen effective date. 
                    Saving will create a new margin version and supersede later calculations.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        <DialogFooter className="space-x-2">
          <Button 
            variant="outline" 
            onClick={handleCancel}
            className="bg-background hover:bg-muted"
          >
            Cancel
          </Button>
          <Button 
            onClick={handleSave}
            className="bg-primary hover:bg-primary-hover text-primary-foreground"
          >
            Save Margin
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
} 