import { useState, useMemo } from "react";
import { ChevronUp, ChevronDown } from "lucide-react";
import { Checkbox } from "../../components/ui/checkbox";
import { format } from "date-fns";
import Loader from "../../../../components/common/Loader";

export function CampaignTable({ campaigns, selectedCampaigns, onSelectionChange, isLoading }) {
  const [sortField, setSortField] = useState("name");
  const [sortDirection, setSortDirection] = useState("asc");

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
        case "lastModified":
          aValue = a.lastModifiedAt?.getTime() ?? 0;
          bValue = b.lastModifiedAt?.getTime() ?? 0;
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

  const SortableHeader = ({ field, children }) => (
    <th
      className="cursor-pointer px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground transition-colors hover:bg-table-header/50"
      onClick={() => handleSort(field)}
    >
      <div className="flex items-center space-x-1">
        <span>{children}</span>
        {sortField === field &&
          (sortDirection === "asc" ? (
            <ChevronUp className="h-3 w-3" />
          ) : (
            <ChevronDown className="h-3 w-3" />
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
              <SortableHeader field="name">Campaign Name</SortableHeader>
              <SortableHeader field="margin">Current Margin %</SortableHeader>
              <SortableHeader field="lastModified">Last Modified</SortableHeader>
            </tr>
          </thead>
          <tbody className="divide-y divide-table-border bg-background">
            {isLoading ? (
              <tr>
                <td colSpan="4" className="py-8 text-center" style={{ height: "50vh" }}>
                  <div className="flex h-full items-center justify-center">
                    <Loader size="small" />
                  </div>
                </td>
              </tr>
            ) : (
              sortedCampaigns.map((campaign) => {
                const currentMargin = campaign?.currentMargin || null;
                const lastModified = campaign?.lastModifiedAt
                  ? new Date(campaign.lastModifiedAt)
                  : null;
                const isSelected = selectedCampaigns.some(
                  (item) => item.campaign === campaign.campaign
                );

                return (
                  <tr
                    key={campaign.campaign}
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
                      <div className="text-sm font-medium text-foreground">{campaign.campaign}</div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="text-sm text-foreground">
                        {currentMargin !== null ? `${currentMargin}%` : "—"}
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="text-sm text-muted-foreground">
                        {lastModified ? format(lastModified, "MMM d, yyyy") : "—"}
                      </div>
                    </td>
                  </tr>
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
