export const getAdvancedFilterOptions = (type) => {
  if (type === "client") {
    return [
      { id: 1, name: "Client", field: "jobgroupName" },
      { id: 2, name: "Priority", field: "JOB_GROUP_NAME" },
    ]
  }
  return [
    { id: 1, name: "Cost centre", field: "jobgroupName" },
    { id: 2, name: "Priority", field: "JOB_GROUP_NAME" },
  ]
};