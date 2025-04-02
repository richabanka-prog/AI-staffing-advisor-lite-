import React from "react";
import { Box, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { IrisTextField } from "@joveo/react-iris";

const ManualMapping = (props) => {
  const {
    feedSchemaMappingMetadata,
    handleFeedMapInputChange,
    isDateFieldMapped,
  } = props;

  return (
    <Box
      className="showMappedJobsContainer"
      sx={{
        display: "flex",
        gap: 2,
        flexDirection: "row",
        maxHeight: "900px",
        transition: "max-height 0.3s ease-in-out",
        overflow: "hidden",
        border: "1px solid",
        borderColor: "border.main",
        borderRadius: "8px",
        p: 4,
      }}
    >
      <Box
        className="MappedNodesContainer"
        sx={{
          flex: 5,
          border: "1px solid",
          borderColor: "border.main",
          borderRadius: "8px",
          overflowY: "scroll",
        }}
      >
        <Box
          className="mappedNodeHeader"
          sx={{
            display: "grid",
            gridGap: "8px",
            gridTemplateColumns: "repeat(12, 1fr)",

            borderBottom: "1px solid",
            borderColor: "border.main",
            p: 1,
            backgroundColor: "background.light",
            borderRadius: "8px 8px 0 0",
            position: "sticky",
            top: 0,
            zIndex: 100,
          }}
        >
          <Typography
            variant="subtitle2Medium"
            color="plainGray.700"
            sx={{
              gridColumnStart: 2,
              gridColumnEnd: 7,
            }}
          >
            Joveo Fields
          </Typography>
          <Typography
            variant="subtitle2Medium"
            color="plainGray.700"
            sx={{
              gridColumnStart: 8,
              gridColumnEnd: 12,
            }}
          >
            Feed Nodes
          </Typography>
        </Box>
        <Box className="mappedNodeBody">
          {feedSchemaMappingMetadata?.map((field, index) => {
            return (
              <Box
                sx={{
                  p: 1,
                  alignItems: "center",
                  display: "grid",
                  gridGap: "8px",
                  gridTemplateColumns: "repeat(12, 1fr)",
                }}
                key={index}
              >
                <Typography
                  variant="subtitle2Regular"
                  color="plainGray.700"
                  sx={{
                    backgroundColor: "background.main",
                    borderRadius: "8px",
                    px: 1.25,
                    py: 1,
                    gridColumnStart: 2,
                    gridColumnEnd: 6,
                  }}
                >
                  {field?.label}
                  {(field?.mandatory ||
                    (isDateFieldMapped && field?.dbField === "dateFormat")) &&
                    "*"}
                </Typography>
                <ArrowForwardIcon
                  sx={{
                    gridColumnStart: 6,
                    gridColumnEnd: 8,
                    justifySelf: "center",
                  }}
                />

                <IrisTextField
                  value={field?.mappedKeyValue || ""}
                  mergeHelperTextElement={false}
                  sx={{
                    gridColumnStart: 8,
                    gridColumnEnd: 12,
                    minWidth: "240px",
                  }}
                  onChange={(e) => handleFeedMapInputChange(e, field)}
                  placeholder={`Enter ${field?.label}`}
                />
              </Box>
            );
          })}
        </Box>
      </Box>
    </Box>
  );
};

export default ManualMapping;
