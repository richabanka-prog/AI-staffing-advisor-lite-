import {
  LOOKER_FILTER_KEYS,
  STATUS_OPTIONS,
} from "../../constants/AppConstants";

const getTotalClients = ({ lookerFilter, hierarchyData }) => {
  if (!hierarchyData || hierarchyData.length === 0) {
    return 0;
  }

  if (!lookerFilter[LOOKER_FILTER_KEYS.AGENCY_ID]) {
    const totalClients = hierarchyData.reduce((acc, curr) => {
      return acc + curr?.clients?.length ?? 0;
    }, 0);
    return totalClients;
  }

  const selectedInstanceData = hierarchyData.find(
    (hierarchyDataObj) =>
      hierarchyDataObj.id === lookerFilter[LOOKER_FILTER_KEYS.AGENCY_ID]
  );
  const totalClients = selectedInstanceData?.clients?.length ?? 0;
  return totalClients;
};

const getActiveClients = ({ lookerFilter, hierarchyData }) => {
  if (!hierarchyData || hierarchyData.length === 0) {
    return 0;
  }

  if (!lookerFilter[LOOKER_FILTER_KEYS.AGENCY_ID]) {
    const totalActiveClients = hierarchyData.reduce((acc, curr) => {
      const activeClients = curr.clients.filter(
        (client) => client.status === STATUS_OPTIONS.ACTIVE
      );

      return acc + activeClients?.length ?? 0;
    }, 0);
    return totalActiveClients;
  }

  const selectedInstanceData = hierarchyData.find(
    (hierarchyDataObj) =>
      hierarchyDataObj.id === lookerFilter[LOOKER_FILTER_KEYS.AGENCY_ID]
  );
  const activeClients = selectedInstanceData.clients.filter(
    (client) => client.status === STATUS_OPTIONS.ACTIVE
  );
  const totalActiveClients = activeClients?.length ?? 0;
  return totalActiveClients;
};

const getInactiveClients = ({ lookerFilter, hierarchyData }) => {
  if (!hierarchyData || hierarchyData.length === 0) {
    return 0;
  }

  if (!lookerFilter[LOOKER_FILTER_KEYS.AGENCY_ID]) {
    const totalInactiveClients = hierarchyData.reduce((acc, curr) => {
      const inactiveClients = curr.clients.filter(
        (client) => client.status === STATUS_OPTIONS.PAUSED
      );

      return acc + inactiveClients?.length ?? 0;
    }, 0);
    return totalInactiveClients;
  }

  const selectedInstanceData = hierarchyData.find(
    (hierarchyDataObj) =>
      hierarchyDataObj.id === lookerFilter[LOOKER_FILTER_KEYS.AGENCY_ID]
  );
  const inactiveClients = selectedInstanceData.clients.filter(
    (client) => client.status === STATUS_OPTIONS.PAUSED
  );
  const totalInactiveClients = inactiveClients?.length ?? 0;
  return totalInactiveClients;
};

const getCampaigns = ({ lookerFilter, hierarchyData }) => {
  if (!hierarchyData || hierarchyData.length === 0) {
    return 0;
  }

  if (!!lookerFilter[LOOKER_FILTER_KEYS.CAMPAIGN_ID]) {
    return 1;
  }

  if (!lookerFilter[LOOKER_FILTER_KEYS.AGENCY_ID]) {
    const totalActiveCampaigns = hierarchyData.reduce((acc, curr) => {
      const activeClients = curr.clients.filter(
        (client) => client.status === STATUS_OPTIONS.ACTIVE
      );

      const totalCampaigns = activeClients.reduce(
        (totalClients, currentClient) => {
          const activeCampaigns = currentClient.campaigns.filter(
            (campaign) =>
              campaign.status === STATUS_OPTIONS.ACTIVE ||
              campaign.status === STATUS_OPTIONS.PAUSED
          );
          return totalClients + activeCampaigns.length;
        },
        0
      );

      return acc + totalCampaigns;
    }, 0);
    return totalActiveCampaigns;
  }

  const selectedInstanceData = hierarchyData.find(
    (hierarchyDataObj) =>
      hierarchyDataObj.id === lookerFilter[LOOKER_FILTER_KEYS.AGENCY_ID]
  );

  if (!lookerFilter[LOOKER_FILTER_KEYS.CLIENT_ID]) {
    const activeClients = selectedInstanceData.clients.filter(
      (client) => client.status === STATUS_OPTIONS.ACTIVE
    );

    const totalCampaigns = activeClients.reduce(
      (totalClients, currentClient) => {
        const activeCampaigns = currentClient.campaigns.filter(
          (campaign) =>
            campaign.status === STATUS_OPTIONS.ACTIVE ||
            campaign.status === STATUS_OPTIONS.PAUSED
        );
        return totalClients + activeCampaigns.length;
      },
      0
    );

    return totalCampaigns;
  }

  const activeClient = selectedInstanceData.clients.find(
    (client) => client.id === lookerFilter[LOOKER_FILTER_KEYS.CLIENT_ID]
  );

  const totalActiveCampaigns = activeClient.campaigns.filter(
    (client) =>
      client.status === STATUS_OPTIONS.ACTIVE ||
      client.status === STATUS_OPTIONS.PAUSED
  );
  return totalActiveCampaigns.length;
};

const getJobGroups = ({ lookerFilter, hierarchyData }) => {
  if (!hierarchyData || hierarchyData.length === 0) {
    return 0;
  }

  if (!!lookerFilter[LOOKER_FILTER_KEYS.JOB_GROUP_ID]) {
    return 1;
  }

  if (!lookerFilter[LOOKER_FILTER_KEYS.AGENCY_ID]) {
    const totalActiveCampaigns = hierarchyData.reduce((acc, curr) => {
      const activeClients = curr.clients.filter(
        (client) => client.status === STATUS_OPTIONS.ACTIVE
      );

      const totalCampaigns = activeClients.reduce(
        (totalClients, currentClient) => {
          const activeCampaigns = currentClient.campaigns.filter(
            (campaign) => campaign.status === STATUS_OPTIONS.ACTIVE
          );
          const totalCampaigns = activeCampaigns.reduce(
            (totalCampaign, currentCampaign) => {
              const activeJobGroups = currentCampaign.jobGroups.filter(
                (jobGroup) =>
                  jobGroup.status === STATUS_OPTIONS.ACTIVE ||
                  jobGroup.status === STATUS_OPTIONS.PAUSED
              );
              return totalCampaign + activeJobGroups.length;
            },
            0
          );
          return totalClients + totalCampaigns;
        },
        0
      );

      return acc + totalCampaigns;
    }, 0);
    return totalActiveCampaigns;
  }

  const selectedInstanceData = hierarchyData.find(
    (hierarchyDataObj) =>
      hierarchyDataObj.id === lookerFilter[LOOKER_FILTER_KEYS.AGENCY_ID]
  );

  if (!lookerFilter[LOOKER_FILTER_KEYS.CLIENT_ID]) {
    const activeClients = selectedInstanceData.clients.filter(
      (client) => client.status === STATUS_OPTIONS.ACTIVE
    );

    const totalCampaigns = activeClients.reduce(
      (totalClients, currentClient) => {
        const activeCampaigns = currentClient.campaigns.filter(
          (campaign) => campaign.status === STATUS_OPTIONS.ACTIVE
        );
        const totalCampaigns = activeCampaigns.reduce(
          (totalCampaign, currentCampaign) => {
            const activeJobGroups = currentCampaign.jobGroups.filter(
              (jobGroup) =>
                jobGroup.status === STATUS_OPTIONS.ACTIVE ||
                jobGroup.status === STATUS_OPTIONS.PAUSED
            );
            return totalCampaign + activeJobGroups.length;
          },
          0
        );
        return totalClients + totalCampaigns;
      },
      0
    );

    return totalCampaigns;
  }

  const activeClient = selectedInstanceData.clients.find(
    (client) => client.id === lookerFilter[LOOKER_FILTER_KEYS.CLIENT_ID]
  );

  const activeCampaigns = activeClient.campaigns.filter(
    (campaign) => campaign.status === STATUS_OPTIONS.ACTIVE
  );
  const totalJobGroups = activeCampaigns.reduce(
    (totalCampaign, currentCampaign) => {
      const activeJobGroups = currentCampaign.jobGroups.filter(
        (jobGroup) =>
          jobGroup.status === STATUS_OPTIONS.ACTIVE ||
          jobGroup.status === STATUS_OPTIONS.PAUSED
      );
      return totalCampaign + activeJobGroups.length;
    },
    0
  );
  return totalJobGroups;
};

export const getStats = ({ lookerFilter, hierarchyData }) => {
  return [
    {
      label: "Total Clients",
      value: getTotalClients({ lookerFilter, hierarchyData }),
    },
    {
      label: "Active Clients",
      value: getActiveClients({ lookerFilter, hierarchyData }),
    },
    {
      label: "Inactive Clients",
      value: getInactiveClients({ lookerFilter, hierarchyData }),
    },
    {
      label: "Campaigns",
      value: getCampaigns({ lookerFilter, hierarchyData }),
    },
    {
      label: "Job groups",
      value: getJobGroups({ lookerFilter, hierarchyData }),
    },
    {
      label: "Total Jobs",
      value: 7200,
    },
    {
      label: "Sponsored Jobs",
      value: 6840,
    },
    {
      label: "Publishers",
      value: 24,
    },
  ];
};
