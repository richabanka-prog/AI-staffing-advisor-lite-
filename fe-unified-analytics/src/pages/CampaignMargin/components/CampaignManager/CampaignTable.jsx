/* eslint-disable react/prop-types -- CampaignMargin table props are internal */
import { Fragment, useState, useMemo, useCallback } from "react";
import { ChevronDown, ChevronRight, ChevronUp, Info } from "lucide-react";
import { Checkbox } from "../../components/ui/checkbox";
import { Button } from "../../components/ui/button";
import Loader from "../../../../components/common/Loader";
import { MarginHistoryTable } from "./MarginHistoryTable";
import { marginsHasHistory } from "./marginHistoryUtils";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../../components/ui/tooltip";

const SAVED_MARGINS_HEADER_INFO =
  "Saved margins only apply on the calendar ranges you define; everywhere else (before, between, or after) uses the default 30%.";

export function CampaignTable({ campaigns, selectedCampaigns, onSelectionChange, isLoading }) {
  const [sortField, setSortField] = useState("name");
  const [sortDirection, setSortDirection] = useState("asc");
  const [expandedCampaigns, setExpandedCampaigns] = useState(() => new Set());

  const toggleExpanded = useCallback((campaignKey) => {
    setExpandedCampaigns((prev) => {
      const next = new Set(prev);
      if (next.has(campaignKey)) {
        next.delete(campaignKey);
      } else {
        next.add(campaignKey);
      }
      return next;
    });
  }, []);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const sortedCampaigns = useMemo(() => {
    return [...campaigns].sort((a, b) => {
      let aValue;
      let bValue;

      switch (sortField) {
        case "name":
          aValue = a.campaign.toLowerCase();
          bValue = b.campaign.toLowerCase();
          break;
        case "margin":
          aValue = a.currentMargin ?? -1;
          bValue = b.currentMargin ?? -1;
          break;
        default:
          return 0;
      }

      if (aValue < bValue) return sortDirection === "asc" ? -1 : 1;
      if (aValue > bValue) return sortDirection === "asc" ? 1 : -1;
      return 0;
    });
  }, [campaigns, sortField, sortDirection]);

  const handleSelectAll = () => {
    if (selectedCampaigns.length === campaigns.length) {
      onSelectionChange([]);
    } else {
      onSelectionChange(campaigns);
    }
  };

  const handleSelectCampaign = (campaign) => {
    if (selectedCampaigns.includes(campaign)) {
      onSelectionChange(selectedCampaigns.filter((name) => name !== campaign));
    } else {
      onSelectionChange([...selectedCampaigns, campaign]);
    }
  };

  const SortableHeader = ({ field, children, infoTooltip }) => (
    <th
      className="cursor-pointer px-4 py-3 text-left text-sm font-medium normal-case tracking-wide text-muted-foreground transition-colors hover:bg-table-header/50"
      onClick={() => handleSort(field)}
    >
      <div className="flex items-center gap-1">
        <span>{children}</span>
        {infoTooltip ? (
          <TooltipProvider delayDuration={200}>
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  className="-m-0.5 inline-flex shrink-0 rounded p-0.5 normal-case text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-table-header"
                  aria-label="How saved margins apply"
                  onClick={(e) => e.stopPropagation()}
                  onPointerDown={(e) => e.stopPropagation()}
                >
                  <Info className="h-4 w-4" aria-hidden />
                </button>
              </TooltipTrigger>
              <TooltipContent side="bottom">{infoTooltip}</TooltipContent>
            </Tooltip>
          </TooltipProvider>
        ) : null}
        {sortField === field &&
          (sortDirection === "asc" ? (
            <ChevronUp className="h-4 w-4 shrink-0" />
          ) : (
            <ChevronDown className="h-4 w-4 shrink-0" />
          ))}
      </div>
    </th>
  );

  return (
    <div className="overflow-hidden rounded-lg border border-border bg-card">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-table-border">
          <thead className="bg-table-header">
            <tr>
              <th className="px-4 py-3 text-left">
                <Checkbox
                  checked={selectedCampaigns.length === campaigns.length && campaigns.length > 0}
                  onCheckedChange={handleSelectAll}
                  aria-label="Select all campaigns"
                />
              </th>
              <SortableHeader field="name" infoTooltip={SAVED_MARGINS_HEADER_INFO}>
                Campaign Name
              </SortableHeader>
              <SortableHeader field="margin">Current Margin %</SortableHeader>
            </tr>
          </thead>
          <tbody className="divide-y divide-table-border bg-background">
            {isLoading ? (
              <tr>
                <td colSpan="3" className="py-8 text-center" style={{ height: "50vh" }}>
                  <div className="flex h-full items-center justify-center">
                    <Loader size="small" />
                  </div>
                </td>
              </tr>
            ) : (
              sortedCampaigns.map((campaign) => {
                const currentMargin = campaign?.currentMargin ?? null;
                const displayCurrentMargin =
                  currentMargin !== null && currentMargin !== undefined ? currentMargin : 30;
                const isSelected = selectedCampaigns.some(
                  (item) => item.campaign === campaign.campaign
                );
                const rowKey = campaign.campaign;
                const isExpanded = expandedCampaigns.has(rowKey);
                const margins = Array.isArray(campaign.margins) ? campaign.margins : [];
                const hasHistory = marginsHasHistory(margins) || currentMargin === null;

                return (
                  <Fragment key={rowKey}>
                    <tr
                      className={`transition-colors hover:bg-table-row-hover ${
                        isSelected ? "bg-chip-bg/30" : ""
                      }`}
                    >
                      <td className="px-4 py-4">
                        <Checkbox
                          checked={isSelected}
                          onCheckedChange={() => handleSelectCampaign(campaign)}
                          aria-label={`Select ${campaign.campaign}`}
                        />
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-start gap-2">
                          {hasHistory ? (
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              className="mt-0.5 h-7 w-7 shrink-0"
                              aria-expanded={isExpanded}
                              aria-label={
                                isExpanded ? "Hide margin history" : "Show margin history"
                              }
                              onClick={() => toggleExpanded(rowKey)}
                            >
                              {isExpanded ? (
                                <ChevronDown className="h-4 w-4" />
                              ) : (
                                <ChevronRight className="h-4 w-4" />
                              )}
                            </Button>
                          ) : null}
                          <div className="min-w-0 flex-1 text-sm font-medium text-foreground">
                            {campaign.campaign}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="text-sm text-foreground">
                          {displayCurrentMargin !== null && displayCurrentMargin !== undefined
                            ? `${displayCurrentMargin}%`
                            : "—"}
                        </div>
                      </td>
                    </tr>
                    {isExpanded && hasHistory && (
                      <tr className="bg-muted/30 hover:bg-muted/30">
                        <td colSpan={3} className="px-4 pb-4 pt-0">
                          <MarginHistoryTable
                            margins={margins}
                            rowKeyPrefix={rowKey}
                            className="ml-9"
                          />
                        </td>
                      </tr>
                    )}
                  </Fragment>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {campaigns.length === 0 && !isLoading && (
        <div className="py-12 text-center text-muted-foreground">
          No campaigns match your current filters.
        </div>
      )}
    </div>
  );
}
