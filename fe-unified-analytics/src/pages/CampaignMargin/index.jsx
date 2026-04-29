import { useState, useMemo, useEffect } from "react";
import { Plus } from "lucide-react";
import { FilterBar } from "./components/CampaignManager/FilterBar";
import { MarginNoTrafficNotification } from "./components/CampaignManager/MarginNoTrafficNotification";
import { DefaultMarginCampaignsSection } from "./components/CampaignManager/DefaultMarginCampaignsSection";
import { CampaignTable } from "./components/CampaignManager/CampaignTable";
import { BulkActionBar } from "./components/CampaignManager/BulkActionBar";
import { MarginModal } from "./components/CampaignManager/MarginModal";
import { AddCampaignModal } from "./components/CampaignManager/AddCampaignModal";
import { Button } from "./components/ui/button";
import { useToast } from "./hooks/use-toast";
import {
  useAddCampaign,
  useDeleteCampaignByClient,
  useFetchCampaigns,
  useFetchDefaultMarginCampaigns,
  useFetchMarginNoTrafficCampaigns,
  useUpdateCampaignsMargin,
} from "./api/hooks";
import { mergeDefaultMarginCampaign } from "./api/defaultMarginCampaigns";
import { UnmappedCampaignsListFilter } from "./api/unmappedCampaignsConstants";
import "./index.css";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";
import { useShallow } from "zustand/react/shallow";
import {
  LOCAL_STORAGE_KEYS,
  GLOBAL_FILTER_KEYS,
  SOCIAL_ANALYTICS_IDENTIFIERS,
} from "../../constants/AppConstants";
import Locked from "../../components/common/Locked";
import { getItemFromLocalStorage } from "../../helpers/localStorageHelpers";
import { searchHierarchyData } from "../../utils/searchHelpers";

const SOCIAL_ANALYTICS_BANNER = "SocialAnalytics.png";

const CampaignManager = () => {
  const { toast } = useToast();
  const [selectedCampaigns, setSelectedCampaigns] = useState([]);
  const [showMarginModal, setShowMarginModal] = useState(false);
  const [showAddCampaignModal, setShowAddCampaignModal] = useState(false);
  const [marginIssueListFilter, setMarginIssueListFilter] = useState(
    UnmappedCampaignsListFilter.NO_TRAFFIC
  );

  const { hierarchy, products } = useGlobalDataStore(
    useShallow((state) => ({
      hierarchy: state.hierarchy,
      products: state.products,
    }))
  );

  const { globalFilters } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
    }))
  );

  const [filters, setFilters] = useState({
    segment1: "all",
    segment2: "all",
    segment3: "all",
    segment4: "all",
    segment5: "all",
    marginStatus: "all",
  });

  const { data: campaignsResponse, isLoading } = useFetchCampaigns({
    clientId: globalFilters[GLOBAL_FILTER_KEYS.CLIENT_ID], // Pass actual clientId, not boolean
    enabled: !!globalFilters[GLOBAL_FILTER_KEYS.CLIENT_ID], // Only enable when clientId exists
  });
  const campaigns = useMemo(() => {
    const d = campaignsResponse?.data;
    return Array.isArray(d) ? d : [];
  }, [campaignsResponse?.data]);

  const {
    data: defaultMarginCampaignIds = [],
    isLoading: defaultMarginCampaignsLoading,
    isError: defaultMarginCampaignsError,
    error: defaultMarginCampaignsErr,
    refetch: refetchDefaultMarginCampaigns,
    isRefetching: defaultMarginCampaignsRefetching,
  } = useFetchDefaultMarginCampaigns({
    globalFilters,
    enabled:
      !!globalFilters[GLOBAL_FILTER_KEYS.CLIENT_ID] &&
      !!globalFilters[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
  });

  const {
    data: marginNoTrafficCampaigns = [],
    isLoading: marginNoTrafficLoading,
    isError: marginNoTrafficError,
    error: marginNoTrafficErr,
    refetch: refetchMarginNoTraffic,
    isRefetching: marginNoTrafficRefetching,
  } = useFetchMarginNoTrafficCampaigns({
    globalFilters,
    listFilter: marginIssueListFilter,
    enabled:
      !!globalFilters[GLOBAL_FILTER_KEYS.CLIENT_ID] &&
      !!globalFilters[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
  });

  const defaultMarginRows = useMemo(() => {
    const unique = [...new Set(defaultMarginCampaignIds)];
    return unique.map((id) => mergeDefaultMarginCampaign(id, campaigns));
  }, [defaultMarginCampaignIds, campaigns]);

  const expectedClientNameForCampaign = useMemo(() => {
    if (!hierarchy?.[SOCIAL_ANALYTICS_IDENTIFIERS.productKey]) return "";
    const resolved = searchHierarchyData(hierarchy, globalFilters, SOCIAL_ANALYTICS_IDENTIFIERS);
    return resolved?.name?.[GLOBAL_FILTER_KEYS.CLIENT_ID] ?? "";
  }, [hierarchy, globalFilters]);

  const filteredCampaigns = useMemo(() => {
    return campaigns?.filter((campaign) => {
      const segments = campaign.campaign.split("|").map((s) => s.trim());

      // Segment filters
      if (filters.segment1 !== "all" && (!segments[3] || segments[3] !== filters.segment1)) {
        return false;
      }
      if (filters.segment2 !== "all" && (!segments[4] || segments[4] !== filters.segment2)) {
        return false;
      }
      if (filters.segment3 !== "all" && (!segments[5] || segments[5] !== filters.segment3)) {
        return false;
      }
      if (filters.segment4 !== "all" && (!segments[6] || segments[6] !== filters.segment4)) {
        return false;
      }
      if (filters.segment5 !== "all" && (!segments[7] || segments[7] !== filters.segment5)) {
        return false;
      }

      // Margin status filter
      if (
        filters.marginStatus === "set" &&
        (campaign?.currentMargin === undefined || campaign?.currentMargin === 0)
      ) {
        return false;
      }
      // on unset , currentMargin should be 0 or null
      if (
        filters.marginStatus === "unset" &&
        campaign?.currentMargin !== undefined &&
        campaign?.currentMargin !== 0
      ) {
        return false;
      }

      return true;
    });
  }, [campaigns, filters]);

  const { mutate: updateMargin, isPending: isUpdatingMargin } = useUpdateCampaignsMargin({
    onSuccess: () => {
      toast({
        title: "Success",
        description: `Margin saved for ${selectedCampaigns.length} campaign${selectedCampaigns.length !== 1 ? "s" : ""}`,
      });
      setSelectedCampaigns([]);
    },
  });
  const { mutate: addCampaign, isPending: isAddingCampaign } = useAddCampaign({
    onSuccess: (_data, variables) => {
      const n = variables?.campaigns?.length ?? 1;
      toast({
        title: "Success",
        description:
          n > 1 ? `Margins added for ${n} campaigns` : "Campaign / margin saved successfully",
        className: "bg-success text-success-foreground border-success",
      });
      setSelectedCampaigns([]);
    },
  });
  const { mutateAsync: deleteCampaign, isPending: isDeletingCampaign } = useDeleteCampaignByClient({
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Campaign deleted successfully",
        className: "bg-success text-success-foreground border-success",
      });
    },
  });

  useEffect(() => {
    setSelectedCampaigns((prev) =>
      prev.filter((campaign) => filteredCampaigns.some((fc) => fc.campaign === campaign.campaign))
    );
  }, [filteredCampaigns]);

  useEffect(() => {
    setSelectedCampaigns((prev) =>
      prev.map((c) => mergeDefaultMarginCampaign(c.campaign, campaigns))
    );
  }, [campaigns]);

  const userEmail = getItemFromLocalStorage(LOCAL_STORAGE_KEYS.EMAIL);

  const isLocked =
    !products?.length ||
    !hierarchy ||
    !userEmail.endsWith("@joveo.com") ||
    !globalFilters[GLOBAL_FILTER_KEYS.ACCOUNT_ID] ||
    !globalFilters[GLOBAL_FILTER_KEYS.CLIENT_ID] ||
    !products.find((item) => item.productKey === SOCIAL_ANALYTICS_IDENTIFIERS.productKey) ||
    !hierarchy?.[SOCIAL_ANALYTICS_IDENTIFIERS.productKey]?.find(
      (item) => item?.id === globalFilters[GLOBAL_FILTER_KEYS.ACCOUNT_ID]
    );

  if (isLocked && !isLoading) {
    return (
      <Locked
        title="Select a specific client to view Campaign Margin App"
        imageUrl={SOCIAL_ANALYTICS_BANNER}
      />
    );
  }

  return (
    <div className="flex h-full min-h-0 flex-col bg-background">
      {/* Scroll only this region so fixed UI (e.g. bulk bar) and global nav overlays aren’t tied to this overflow box */}
      <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden">
        {/* Sticky header + filters: keep z-auto so navbar account dropdown (separate subtree) isn’t visually/stacking-competed */}
        <div className="sticky top-0 bg-background">
          {/* Header */}
          <div className="border-b border-border bg-card px-6 py-4">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h1 className="text-2xl font-bold text-foreground">Campaign Margin Manager</h1>
                <p className="text-muted-foreground">Manage margins for social media campaigns</p>
              </div>
              <div className="flex flex-wrap items-center justify-end gap-3">
                <Button
                  onClick={() => setShowAddCampaignModal(true)}
                  className="bg-primary text-primary-foreground hover:bg-primary-hover"
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Add New Campaign
                </Button>
                <MarginNoTrafficNotification
                  listFilter={marginIssueListFilter}
                  onListFilterChange={setMarginIssueListFilter}
                  campaignEntries={marginNoTrafficCampaigns}
                  isLoading={marginNoTrafficLoading}
                  isError={marginNoTrafficError}
                  error={marginNoTrafficErr}
                  onRetry={refetchMarginNoTraffic}
                  onRefreshList={refetchMarginNoTraffic}
                  isRefreshListFetching={marginNoTrafficRefetching}
                  isRefreshListDisabled={marginNoTrafficLoading || marginNoTrafficRefetching}
                  onDeleteCampaign={async ({ campaignName, clientId }) => {
                    try {
                      await deleteCampaign({
                        clientId: clientId || globalFilters[GLOBAL_FILTER_KEYS.CLIENT_ID],
                        campaignName,
                      });
                    } catch (err) {
                      toast({
                        title: "Delete failed",
                        description: err?.message || "Could not delete campaign",
                        variant: "destructive",
                      });
                    }
                  }}
                />
                <div className="text-sm text-muted-foreground">
                  {filteredCampaigns.length} of {campaigns.length} campaigns
                </div>
              </div>
            </div>
          </div>

          {/* Filter Bar */}
          <FilterBar campaigns={campaigns} filters={filters} onFiltersChange={setFilters} />
        </div>

        {/* Main Content */}
        <div className="p-6 pb-32">
          <DefaultMarginCampaignsSection
            rows={defaultMarginRows}
            isLoading={defaultMarginCampaignsLoading}
            isError={defaultMarginCampaignsError}
            error={defaultMarginCampaignsErr}
            onRetry={refetchDefaultMarginCampaigns}
            onRefreshList={refetchDefaultMarginCampaigns}
            isRefreshListFetching={defaultMarginCampaignsRefetching}
            isRefreshListDisabled={
              defaultMarginCampaignsLoading || defaultMarginCampaignsRefetching
            }
            onAddCampaign={(campaigns) =>
              addCampaign({
                clientId: globalFilters[GLOBAL_FILTER_KEYS.CLIENT_ID],
                campaigns,
              })
            }
            isSaving={isAddingCampaign}
          />
          <CampaignTable
            campaigns={filteredCampaigns}
            selectedCampaigns={selectedCampaigns}
            onSelectionChange={setSelectedCampaigns}
            isLoading={isLoading || isUpdatingMargin || isAddingCampaign || isDeletingCampaign}
          />
        </div>
      </div>

      {/* Bulk Action Bar */}
      <BulkActionBar
        selectedCount={selectedCampaigns.length}
        onSetMargin={() => setShowMarginModal(true)}
      />

      {/* Margin Modal */}
      <MarginModal
        open={showMarginModal}
        onOpenChange={setShowMarginModal}
        selectedCampaigns={selectedCampaigns}
        onSave={(payload) =>
          updateMargin({
            ...payload,
            clientId: globalFilters[GLOBAL_FILTER_KEYS.CLIENT_ID],
          })
        }
      />

      {/* Add Campaign Modal */}
      <AddCampaignModal
        open={showAddCampaignModal}
        onOpenChange={setShowAddCampaignModal}
        onSave={addCampaign}
        clientId={globalFilters[GLOBAL_FILTER_KEYS.CLIENT_ID]}
        expectedClientName={expectedClientNameForCampaign}
      />
    </div>
  );
};

export default CampaignManager;
