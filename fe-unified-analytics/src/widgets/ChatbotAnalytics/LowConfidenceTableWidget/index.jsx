import React, { useMemo, useState, useEffect } from "react";

import {
  LowConfidenceTableWidgetContainer,
  Header,
  TitleContainer,
  TableContainer,
  PaginationContainer,
  Footer,
  Note,
} from "./styles";

import Title from "../../../components/common/Title";
import DataTable from "../../../components/common/DataTable";
import Pagination from "../../../components/common/Pagination";

import { getColumns } from "./helpers";
import Download from "../../../components/common/WidgetDownload";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";

const LowConfidenceTableWidget = ({
  config,
  data,
  uiConfig,
  onDownload
}) => {
  const [page, setPage] = useState(1)
  const [pageCount, setPageCount] = useState(0)

  const columns = useMemo(() => {
    return getColumns(config, data);
  }, [config, data]);

  const totalRows = useMemo(() => {
    return data?.length || 0;
  }, [data?.length]);

  return (
    <LowConfidenceTableWidgetContainer>
      <Header screenWidth={uiConfig?.width}>
        <TitleContainer>
          {!!config?.showTitle && <Title text={config?.title || ""} />}
        </TitleContainer>
        {
          !!onDownload && <Download onDownload={onDownload} />
        }
      </Header>
      {
        !!columns?.length && (
          <TableContainer>
            <DataTable
              data={data}
              columns={columns}
              headerOptionsEnabled={false}
              page={page}
              pageSize={config?.pageSize || 5}
              onPageCountChange={(count) => {
                setPageCount(count)
                setPage(1)
              }}
              tableAdditionalWidth={100}
            />
          </TableContainer>
        )
      }
      {
        (!data?.length || !columns?.length) && (
          <WidgetEmptyState />
        )
      }
      <Footer>
        {
          (pageCount > 1 && !!data?.length) && (
            <PaginationContainer>
              <Note>
                <strong>Note : </strong>
                {(() => {
                  const pageSize = 10;
                  const displayedTotal = totalRows > 500 ? 500 : totalRows;
                  const startRecord = (page - 1) * pageSize + 1;
                  const endRecord = Math.min(page * pageSize, displayedTotal);
                  
                  if (totalRows > 500) {
                    return `Showing ${startRecord}-${endRecord} of first 500 records (${totalRows} total).`;
                  }
                  return `Showing ${startRecord}-${endRecord} of ${totalRows} records.`;
                })()}
              </Note>
              <Pagination
                pageCount={pageCount}
                currentPage={page}
                onPageChange={setPage}
              />
            </PaginationContainer>
          )
        }
      </Footer>
    </LowConfidenceTableWidgetContainer>
  );
};

export default LowConfidenceTableWidget;
