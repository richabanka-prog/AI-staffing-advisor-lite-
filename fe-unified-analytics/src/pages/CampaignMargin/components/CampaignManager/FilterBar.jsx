import { useMemo } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import { RadioGroup, RadioGroupItem } from "../../components/ui/radio-group";
import { Label } from "../../components/ui/label";

export function FilterBar({ campaigns, filters, onFiltersChange }) {
  // Extract unique values for each segment position
  const segmentOptions = useMemo(() => {
    const segments = [new Set(), new Set(), new Set(), new Set(), new Set()];

    campaigns?.forEach((campaign) => {
      const campaignSegments = campaign?.campaign?.split("|").map((s) => s.trim());
      campaignSegments.forEach((segment, index) => {
        if (index > 2 && segment) {
          segments[index - 3]?.add(segment);
        }
      });
    });

    return segments.map((set) => Array.from(set).sort());
  }, [campaigns]);

  return (
    <div className="z-5 space-y-4 border-b border-filter-border bg-filter-bg p-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {/* Segment Filters */}
        {[1, 2, 3, 4, 5].map((segmentNum) => (
          <div key={segmentNum} className="space-y-2">
            <Label className="text-sm font-medium text-foreground">Segment {segmentNum}</Label>
            <Select
              value={filters[`segment${segmentNum}`]}
              onValueChange={(value) =>
                onFiltersChange({ ...filters, [`segment${segmentNum}`]: value })
              }
            >
              <SelectTrigger className="bg-background">
                <SelectValue placeholder={`Select segment ${segmentNum}`} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                {segmentOptions[segmentNum - 1]?.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        ))}

        {/* Margin Status Filter */}
        <div className="space-y-2">
          <Label className="text-sm font-medium text-foreground">Margin Status</Label>
          <RadioGroup
            value={filters.marginStatus}
            onValueChange={(value) => onFiltersChange({ ...filters, marginStatus: value })}
            className="flex space-x-4"
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="all" id="all" />
              <Label htmlFor="all" className="text-sm">
                All
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="set" id="set" />
              <Label htmlFor="set" className="text-sm">
                Set
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="unset" id="unset" />
              <Label htmlFor="unset" className="text-sm">
                Unset
              </Label>
            </div>
          </RadioGroup>
        </div>
      </div>
    </div>
  );
}
