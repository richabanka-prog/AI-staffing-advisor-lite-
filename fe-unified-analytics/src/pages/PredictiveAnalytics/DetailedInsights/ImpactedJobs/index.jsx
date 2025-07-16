import { useMemo, useState } from "react";

import { ImpactedJobsContainer, TableContainer, PaginationContainer } from "./styles";

import DataTable from "../../../../components/common/DataTable";
import Pagination from "../../../../components/common/Pagination";

import { getColumns } from "./helpers";

const data = [
  {
    "Job Title": "Senior Software Engineer\nTechnology",
    "Risk Score": "Critical",
    "Why job is at Risk": [
      "Extended open period with no candidate progression",
      "Critical risk score indicating imminent closure"
    ],
    "Suggested Action": "Emergency review: Restructure or close within 48 hours",
    "Job Type": "Permanent",
    "Location": "San Francisco, CA",
    "Days Open": 45,
    "Time to Fill": 45,
    "Source": "Indeed\nJoveo",
    "Fill Probability (%)": "2.7%",
    "Recruiter": "Shawn White"
  },
  {
    "Job Title": "Manufacturing Supervisor\nManufacturing",
    "Risk Score": "Critical",
    "Why job is at Risk": [
      "Critical risk score indicating imminent closure",
      "Client decision-making delays stalling progress"
    ],
    "Suggested Action": "Immediate triage: Save, restructure, or close",
    "Job Type": "Direct Hire",
    "Location": "Detroit, MI",
    "Days Open": 32,
    "Time to Fill": 32,
    "Source": "ZipRecruiter\nJoveo",
    "Fill Probability (%)": "2.4%",
    "Recruiter": "Emily Johnson"
  },
  {
    "Job Title": "Marketing Specialist\nMarketing",
    "Risk Score": "Critical",
    "Why job is at Risk": [
      "Initial outreach completed, awaiting follow-up responses",
      "Potential candidate interest but no formal application received"
    ],
    "Suggested Action": "Critical assessment: Identify key assets and make a decision",
    "Job Type": "Permanent",
    "Location": "Austin, TX",
    "Days Open": 28,
    "Time to Fill": 28,
    "Source": "LinkedIn\nJoveo",
    "Fill Probability (%)": "3.1%",
    "Recruiter": "Michael Davis"
  },
  {
    "Job Title": "Product Manager\nProduct Development",
    "Risk Score": "Critical",
    "Why job is at Risk": [
      "High candidate dropout rate during interview process",
      "Feedback on company culture affecting candidate perception"
    ],
    "Suggested Action": "Urgent communication: Inform stakeholders of potential changes within 24 hours",
    "Job Type": "Sourcing",
    "Location": "Seattle, WA",
    "Days Open": 50,
    "Time to Fill": 50,
    "Source": "Indeed Flex\nJoveo",
    "Fill Probability (%)": "2.9%",
    "Recruiter": "Jessica Smith"
  },
  {
    "Job Title": "Data Analyst\nAnalytics",
    "Risk Score": "Critical",
    "Why job is at Risk": [
      "Positive engagement from top-tier talent",
      "Next steps in pipeline are delayed due to scheduling conflicts"
    ],
    "Suggested Action": "Financial analysis: Evaluate cash flow and determine actionable steps",
    "Job Type": "Contract",
    "Location": "Boston, MA",
    "Days Open": 19,
    "Time to Fill": 19,
    "Source": "Monster\nJoveo",
    "Fill Probability (%)": "3.5%",
    "Recruiter": "David Brown"
  },
  {
    "Job Title": "UX Designer\nDesign",
    "Risk Score": "Critical",
    "Why job is at Risk": [
      "Recruiter overloaded with high-complexity roles",
      "Client decision-making delays stalling progress"
    ],
    "Suggested Action": "Urgent workload redistribution to available team members",
    "Job Type": "Temporary",
    "Location": "Miami, FL",
    "Days Open": 67,
    "Time to Fill": 67,
    "Source": "CareerBuilder\nNon Joveo",
    "Fill Probability (%)": "2.8%",
    "Recruiter": "Laura Wilson"
  },
  {
    "Job Title": "Sales Executive\nSales",
    "Risk Score": "Critical",
    "Why job is at Risk": [
      "Critical risk score indicating imminent closure",
      "Client decision-making delays stalling progress"
    ],
    "Suggested Action": "Immediate triage: Save, restructure, or decision needed",
    "Job Type": "Temporary",
    "Location": "Denver, CO",
    "Days Open": 84,
    "Time to Fill": 84,
    "Source": "Glassdoor\nNon Joveo",
    "Fill Probability (%)": "3.0%",
    "Recruiter": "James Taylor"
  }
];

const cols = [
  "Job Title",
  "Risk Score",
  "Why job is at Risk",
  "Suggested Action",
  "Job Type",
  "Location",
  "Days Open",
  "Time to Fill",
  "Source",
  "Fill Probability (%)",
  "Recruiter"
]

const ImpactedJobs = () => {
  const [page, setPage] = useState(1);
  const [pageCount, setPageCount] = useState(1);

  const columns = useMemo(() => {
    return getColumns({ columns: cols, rows: data });
  }, [data]);

  console.log({ columns })

  return (
    <ImpactedJobsContainer>
      {
        !!columns?.length && (
          <TableContainer>
            <DataTable
              data={data}
              columns={columns}
              headerOptionsEnabled={false}
              page={page}
              onPageCountChange={(count) => {
                setPageCount(count)
                setPage(1)
              }}
            />
          </TableContainer>
        )
      }
      {
        (pageCount > 1 && !!data?.length) && (
          <PaginationContainer>
            <Pagination
              pageCount={pageCount}
              currentPage={page}
              onPageChange={setPage}
            />
          </PaginationContainer>
        )
      }
    </ImpactedJobsContainer>
  );
}

export default ImpactedJobs;