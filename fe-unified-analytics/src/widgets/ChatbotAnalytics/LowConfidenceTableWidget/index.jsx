import React, { useMemo, useState, useEffect } from "react";

import {
  LowConfidenceTableWidgetContainer,
  Header,
  TitleContainer,
  TableContainer,
  PaginationContainer,
  Footer,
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
