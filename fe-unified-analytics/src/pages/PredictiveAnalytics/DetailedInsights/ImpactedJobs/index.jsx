import { useMemo, useState } from "react";

import { ImpactedJobsContainer, TableContainer, PaginationContainer } from "./styles";

import DataTable from "../../../../components/common/DataTable";
import Pagination from "../../../../components/common/Pagination";

import { getColumns } from "./helpers";

import data from "../../predictions_with_source.csv"

const ImpactedJobs = ({ insight }) => {
  const [page, setPage] = useState(1);
  const [pageCount, setPageCount] = useState(1);

  const filteredData = useMemo(() => {
    const affectedJobs = insight.order_ids
    return data.filter(item => affectedJobs.includes(parseInt(item.ORDER_ID)));
  }, [data, insight]);

  const columns = useMemo(() => {
    return getColumns({ rows: filteredData });
  }, [data]);

  console.log({ data, insight })

  return (
    <ImpactedJobsContainer>
      {
        !!columns?.length && (
          <TableContainer>
            <DataTable
              data={filteredData}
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