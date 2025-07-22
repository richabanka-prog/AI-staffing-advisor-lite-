export const getFilterOptions = ({
  filter,
  data,
  sourcerData
}) => {
  console.log({ filter, data, sourcerData })
  switch (filter?.name) {
    case "Job type": {
      const jobTypes = [...new Set(data?.map(item => item[filter?.field]))].map(item => ({ id: item, name: item, key: filter?.field }))
      return jobTypes
    }
    case "Source": {
      const sources = [...new Set(sourcerData?.map(item => item[filter?.field]))].map(item => ({ id: item, name: item, key: filter?.field }))
      return sources
    }

    case "Region": {
      const regions = [...new Set(data?.map(item => item[filter?.field]))].map(item => ({ id: item, name: item, key: filter?.field }))
      return regions
    }

    case "Cost centre": {
      const costCentres = [...new Set(data?.map(item => item[filter?.field]))].map(item => ({ id: item, name: item, key: filter?.field }))
      return costCentres
    }

    case "Branch": {
      const branches = [...new Set(data?.map(item => item[filter?.field]))].map(item => ({ id: item, name: item, key: filter?.field }))
      return branches
    }

    case "Location": {
      const locations = [...new Set(data?.map(item => item[filter?.field]))].map(item => ({ id: item, name: item, key: filter?.field }))
      return locations
    }

    case "Client": {
      const clients = [...new Set(data?.map(item => item[filter?.field]))].map(item => ({ id: item, name: item, key: filter?.field }))
      return clients
    }

    case "Recruiter": {
      const recruiters = [...new Set(data?.map(item => item[filter?.field]))].map(item => ({ id: item, name: item }))
      return recruiters
    }

  }
}