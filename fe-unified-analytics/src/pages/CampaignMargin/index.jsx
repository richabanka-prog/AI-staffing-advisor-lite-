import { useState, useMemo, useEffect } from "react";
import { Plus } from "lucide-react";
import { FilterBar } from "./components/CampaignManager/FilterBar";
import { CampaignTable } from "./components/CampaignManager/CampaignTable";
import { BulkActionBar } from "./components/CampaignManager/BulkActionBar";
import { MarginModal } from "./components/CampaignManager/MarginModal";
import { AddCampaignModal } from "./components/CampaignManager/AddCampaignModal";
import { Button } from "./components/ui/button";
import { useToast } from "./hooks/use-toast";
import { useAddCampaign, useFetchCampaigns, useUpdateCampaignsMargin } from "./api/hooks";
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

const SOCIAL_ANALYTICS_BANNER = "SocialAnalytics.png";

const CampaignManager = () => {
  const { toast } = useToast();
  const [selectedCampaigns, setSelectedCampaigns] = useState([]);
  const [showMarginModal, setShowMarginModal] = useState(false);
  const [showAddCampaignModal, setShowAddCampaignModal] = useState(false);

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
  const campaigns = campaignsResponse?.data || [];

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
    onSuccess: () => {
      toast({
        title: "Success",
        description: `Campaign added successfully`,
        className: "bg-success text-success-foreground border-success",
      });
      setSelectedCampaigns([]);
    },
  });

  useEffect(() => {
    const updatedSelectedCampaigns = selectedCampaigns.filter((campaign) =>
      filteredCampaigns.some((filteredCampaign) => filteredCampaign.campaign === campaign.campaign)
    );
    setSelectedCampaigns(updatedSelectedCampaigns);
  }, [filteredCampaigns]);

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
    <div className="h-screen overflow-y-auto bg-background">
      {/* Sticky Container for Header + Filter Bar */}
      <div className="z-5 sticky top-0 bg-background">
        {/* Header */}
        <div className="border-b border-border bg-card px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Campaign Margin Manager</h1>
              <p className="text-muted-foreground">Manage margins for social media campaigns</p>
            </div>
            <Button
              onClick={() => setShowAddCampaignModal(true)}
              className="bg-primary text-primary-foreground hover:bg-primary-hover"
            >
              <Plus className="mr-2 h-4 w-4" />
              Add New Campaign
            </Button>
            <div className="text-sm text-muted-foreground">
              {filteredCampaigns.length} of {campaigns.length} campaigns
            </div>
          </div>
        </div>

        {/* Filter Bar */}
        <FilterBar campaigns={campaigns} filters={filters} onFiltersChange={setFilters} />
      </div>

      {/* Main Content */}
      <div className="p-6 pb-32">
        <CampaignTable
          campaigns={filteredCampaigns}
          selectedCampaigns={selectedCampaigns}
          onSelectionChange={setSelectedCampaigns}
          isLoading={isLoading || isUpdatingMargin || isAddingCampaign}
        />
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
        onSave={updateMargin}
      />

      {/* Add Campaign Modal */}
      <AddCampaignModal
        open={showAddCampaignModal}
        onOpenChange={setShowAddCampaignModal}
        onSave={addCampaign}
        clientId={globalFilters[GLOBAL_FILTER_KEYS.CLIENT_ID]}
      />
    </div>
  );
};

export default CampaignManager;
