import { useState } from "react";
import { Calendar } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "../../components/ui/dialog";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "../../components/ui/popover";
import { Calendar as CalendarComponent } from "../../components/ui/calendar";
import { format } from "date-fns";

export function AddCampaignModal({ open, onOpenChange, onSave, clientId }) {
  const [campaignName, setCampaignName] = useState("");
  const [marginPct, setMarginPct] = useState("");
  const [effectiveDate, setEffectiveDate] = useState(new Date());
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    // Validate campaign name
    if (!campaignName.trim()) {
      newErrors.name = "Please enter a campaign name";
    }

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

  const handleSave = () => {
    if (!validateForm()) return;

    const margin = parseFloat(marginPct);
    const dateStr = format(effectiveDate, "yyyy-MM-dd");

    onSave({
      campaign: campaignName.trim(),
      margin: margin,
      effective_date: dateStr,
      clientId: clientId 
    });

    // Reset form
    setCampaignName("");
    setMarginPct("");
    setEffectiveDate(new Date());
    setErrors({});
    onOpenChange(false);
  };

  const handleCancel = () => {
    setCampaignName("");
    setMarginPct("");
    setEffectiveDate(new Date());
    setErrors({});
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg bg-card border border-border">
        <DialogHeader>
          <DialogTitle className="text-foreground">Add New Campaign</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Campaign Name */}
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
            {errors.name && (
              <p className="text-sm text-destructive">{errors.name}</p>
            )}
          </div>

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
            Add Campaign
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
} 