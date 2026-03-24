import { PRIORITY_COLOR_MAP } from "../../constants";

export const getFilterOptions = ({ filter, data, sourcerData, insightsData }) => {
  switch (filter?.name) {
    case "Job type": {
      const jobTypes = [...new Set(data?.map((item) => item[filter?.field]))].map((item) => ({
        id: item,
        name: item,
        key: filter?.field,
      }));
      return jobTypes;
    }
    case "Source": {
      const sources = [...new Set(sourcerData?.map((item) => item[filter?.field]))].map((item) => ({
        id: item,
        name: item,
        key: filter?.field,
      }));
      return sources;
    }

    case "Region": {
      const regions = [...new Set(data?.map((item) => item[filter?.field]))].map((item) => ({
        id: item,
        name: item,
        key: filter?.field,
      }));
      return regions;
    }

    case "Branch": {
      const branches = [...new Set(data?.map((item) => item[filter?.field]))].map((item) => ({
        id: item,
        name: item,
        key: filter?.field,
      }));
      return branches;
    }

    case "Location": {
      const locations = [...new Set(data?.map((item) => item[filter?.field]))].map((item) => ({
        id: item,
        name: item,
        key: filter?.field,
      }));
      return locations;
    }

    case "Client": {
      if (!!insightsData?.length) {
        const clients = [
          ...new Set(
            insightsData?.filter((item) => item.Category === "client")?.map((item) => item.Entity)
          ),
        ].map((item) => ({ id: item, name: item, key: "Entity" }));
        return clients;
      }
      return [];
    }

    case "Cost centre": {
      if (!!insightsData?.length) {
        const costCentres = [
          ...new Set(
            insightsData
              ?.filter((item) => item.Category === "cost_center")
              ?.map((item) => item.Entity)
          ),
        ].map((item) => ({ id: item, name: item, key: "Entity" }));
        return costCentres;
      }
      return [];
    }

    case "Recruiter": {
      const recruiters = [...new Set(data?.map((item) => item[filter?.field]))].map((item) => ({
        id: item,
        name: item,
      }));
      return recruiters;
    }

    case "Priority": {
      const priorities = Object.keys(PRIORITY_COLOR_MAP).map((item) => ({
        id: item,
        name: item,
        key: "Priority",
      }));
      return priorities;
    }
  }
};
