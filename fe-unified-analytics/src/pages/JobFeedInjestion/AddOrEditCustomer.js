import { React, useEffect, useState } from "react";
import { IrisSelect, IrisTextField, IrisTooltip } from "@joveo/react-iris";
import {
  Box,
  Button,
  CircularProgress,
  InputAdornment,
  Skeleton,
  Typography,
} from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import InfoIcon from "@mui/icons-material/Info";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import UploadIcon from "./UploadIcon";
import {
  jobFeedMappingClient,
  mediaPlannerClient,
} from "../../helpers/axiosClient";
import { DATE_FORMATS, FEED_MAPPING_FIELDS } from "./contants";
import CloseIcon from "@mui/icons-material/Close";

const AddOrEditCustomer = (props) => {
  const {
    formState,
    setFormState,
    isFormDetailsLoading,
    selectedClient,
    setSelectedClient,
    setIsAddEditMode,
    setSnackBarState,
  } = props;
  const [feedSchemaMappingMetadata, setFeedSchemaMappingMetadata] =
    useState(FEED_MAPPING_FIELDS);

  const [nodesState, setNodesState] = useState({
    allNodes: [],
    mappedNodes: [],
    unmappedNodes: [],
  });
  const [isFeedMappingLoading, setIsFeedMappingLoading] = useState(false);
  const [showMapping, setShowMapping] = useState(false);
  const [jobFeedMapping, setJobFeedMapping] = useState([]);
  const [isenterManual, setIsEnterManual] = useState(false);
  const [isAddManualFeed, setIsAddManualFeed] = useState(false);
  // const getCountriesList = async () => {
  //   setIsCountriesListLoading(true);
  //   try {
  //     const response = await dsLocationClient.get();
  //     if (response.status === 200 && response.data) {
  //       let countriesListTemp = [];
  //       response.data?.forEach((country) => {
  //         countriesListTemp.push({
  //           display: country.country,
  //           value: country.country,
  //         });
  //       });
  //       setCountriesList(countriesListTemp);
  //       setIsCountriesListLoading(false);
  //     }
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };
  const handleFeedMapping = async () => {
    setIsAddManualFeed(false);
    setIsEnterManual(false);
    setShowMapping(false);
    setIsFeedMappingLoading(true);
    try {
      const mappingResponse = await jobFeedMappingClient.post(
        "/feedutils/preview",
        {
          url: formState.jobUrl,
        }
      );
      if (mappingResponse.status === 200 && mappingResponse.data) {
        setJobFeedMapping(mappingResponse.data);
        prepareMappingData(mappingResponse.data);
        setShowMapping(true);
      }
    } catch (error) {
      setIsEnterManual(true);
      if (selectedClient && formState.schemaMappings) {
        const updateSchemaMappingMetadata = feedSchemaMappingMetadata.map(
          (field) => {
            field.mappedKeyValue = formState?.schemaMappings?.[field.fieldName];
            return field;
          }
        );
        setFeedSchemaMappingMetadata(updateSchemaMappingMetadata);
      }
    } finally {
      setIsFeedMappingLoading(false);
    }
  };
  const prepareMappingData = (feedData) => {
    const allNodes = [];

    Object.keys(feedData.expected_mapping).forEach((key) => {
      allNodes.push({ value: key, display: key });
    });

    let updatedSchemaMappingMetadata;
    if (selectedClient && formState.schemaMappings) {
      updatedSchemaMappingMetadata = feedSchemaMappingMetadata.map((field) => ({
        ...field,
        mappedKeyValue: formState?.schemaMappings?.[field.fieldName],
      }));
    } else {
      updatedSchemaMappingMetadata = feedSchemaMappingMetadata.map((field) => {
        const matchingEntry = Object.entries(feedData?.expected_mapping).find(
          ([key, value]) => value === field.dbField
        );
        return {
          ...field,
          mappedKeyValue: matchingEntry ? matchingEntry[0] : null,
        };
      });
    }
    setFeedSchemaMappingMetadata(updatedSchemaMappingMetadata);

    const mappedValues = updatedSchemaMappingMetadata
      .map((field) => field.mappedKeyValue)
      .filter(Boolean);

    const unmappedKeys = allNodes
      .filter((node) => !mappedValues.includes(node.value))
      .map((node) => ({ display: node.value, value: node.value }));

    setNodesState((prevState) => ({
      ...prevState,
      allNodes: allNodes,
      unmappedNodes: unmappedKeys,
    }));
  };
  const handleFeedMapChange = (option, field) => {
    const currentMappedValue = feedSchemaMappingMetadata.find(
      (metaField) => metaField.fieldName === field.fieldName
    )?.mappedKeyValue;

    if (currentMappedValue) {
      setNodesState((prevState) => ({
        ...prevState,
        unmappedNodes: [
          ...prevState.unmappedNodes,
          { display: currentMappedValue, value: currentMappedValue },
        ],
      }));
    }

    const feedMeetaTemp = [
      ...feedSchemaMappingMetadata.map((metaField) => {
        if (metaField.fieldName === field.fieldName) {
          metaField.mappedKeyValue = option[0].value;
        }
        return metaField;
      }),
    ];
    setFeedSchemaMappingMetadata(feedMeetaTemp);

    setNodesState((prevState) => ({
      ...prevState,
      unmappedNodes: prevState.unmappedNodes.filter(
        (node) => node.value !== option[0].value
      ),
    }));
  };
  const hnadleFeedMapInputChange = (e, field) => {
    const feedMeetaTemp = feedSchemaMappingMetadata.map((metaField) => {
      if (metaField.fieldName === field.fieldName) {
        metaField.mappedKeyValue = e.target.value;
      }
      return metaField;
    });
    setFeedSchemaMappingMetadata(feedMeetaTemp);
  };
  const handleEditModeClose = () => {
    setIsAddEditMode(false);
    setSelectedClient(null);
    setFormState({
      customerName: "",
      jobCategory: [],
      brandName: "",
      country: [{ display: "United States", value: "United States" }],
      atsName: "",
      schemaMappings: {},
      jobUrl: "",
      applicationFormComplexity: {
        loginRequired: false,
        numberOfPagesInApplicationForm: 0,
        numberOfDocumentsToUpload: 0,
      },
    });
  };
  const isDateFieldMapped = feedSchemaMappingMetadata.some(
    (field) =>
      (field.dbField === "date" ||
        field.dbField === "endDate" ||
        field.dbField === "lastmodifieddate" ||
        field.dbField === "pubDate") &&
      field.mappedKeyValue
  );
  const checkForMandotoryFields = () => {
    const mandatoryFields = [
      "customerName",
      "country",
      "atsName",
      "jobCategory",
      "jobUrl",
    ];
    const missingFields = mandatoryFields.filter((field) => {
      if (field === "jobCatgory") {
        return !formState[field] || formState[field].length === 0;
      }
      return !formState[field];
    });

    const missingFieldsInFeedMap = feedSchemaMappingMetadata.filter(
      (field) =>
        (field?.mandatory ||
          (isDateFieldMapped && field.dbField === "dateFormat")) &&
        !field.mappedKeyValue
    );

    return missingFields.length === 0 && missingFieldsInFeedMap.length === 0;
  };
  const handleSubmit = async () => {
    const postData = {
      clientId: selectedClient ? selectedClient : "",
      customerName: formState.customerName,
      jobCategories: formState.jobCategory.map((item) => item.value),
      brandName: formState.brandName,
      country: formState.country[0]?.value,
      ats: formState.atsName,
      applicationFormComplexityDto: {
        loginRequired: formState.applicationFormComplexity.loginRequired,
        numberOfPagesInApplicationForm:
          formState.applicationFormComplexity.numberOfPagesInApplicationForm,
        numberOfDocumentsToUpload:
          formState.applicationFormComplexity.numberOfDocumentsToUpload,
      },
      feedCreateRequest: {
        xmlFeedUrl: formState.jobUrl,
        fileType: "XML",
        mandatoryFields: [
          "source",
          "job",
          "title",
          "description",
          "url",
          "refNumber",
        ],
        csvSeparator: "",
        urlParamsToStrip: [""],
        schemaMappings: {
          ...feedSchemaMappingMetadata.reduce(
            (acc, item) => ({
              ...acc,
              [item.fieldName]: item.mappedKeyValue || "",
            }),
            {}
          ),
          schemaMappingAdditional: {},
          schemaMappingPublisher: {},
        },
        schemaValueDefaults: {},
        schemaValueOverrides: {},
        status: "ACTIVE",
      },
    };
    try {
      if (selectedClient) {
        const response = await mediaPlannerClient.put(
          `/client?clientId=${selectedClient}`,
          postData
        );
        if (response.status === 200 && response.data) {
          setSnackBarState({
            open: true,
            message: "Customer updated successfully",
            type: "success",
          });
          setIsAddEditMode(false);
          setSelectedClient(null);
          setFormState({
            customerName: "",
            jobCategory: [],
            brandName: "",
            country: [{ display: "United States", value: "United States" }],
            atsName: "",
            jobUrl: "",
            schemaMappings: {},
            applicationFormComplexity: {
              loginRequired: false,
              numberOfPagesInApplicationForm: 0,
              numberOfDocumentsToUpload: 0,
            },
          });
        }
      } else {
        const response = await mediaPlannerClient.post("/client", postData);
        if (response.status === 200) {
          setSnackBarState({
            open: true,
            message: "Customer created successfully",
            type: "success",
          });
          setIsAddEditMode(false);
          setSelectedClient(null);
          setFormState({
            customerName: "",
            jobCategory: [],
            brandName: "",
            country: [{ display: "United States", value: "United States" }],
            atsName: "",
            jobUrl: "",
            schemaMappings: {},
            applicationFormComplexity: {
              loginRequired: false,
              numberOfPagesInApplicationForm: 0,
              numberOfDocumentsToUpload: 0,
            },
          });
        }
      }
    } catch (error) {
      setSnackBarState({
        open: true,
        message: "Error creating/updating customer",
        type: "error",
      });
    }
  };
  useEffect(() => {
    if (!selectedClient) return;
    handleFeedMapping();
  }, [selectedClient]);
  return (
    <Box sx={{}}>
      <Box
        className="header-box"
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          backgroundColor: "#2196F3",
          py: 2,
          pr: 2,
          pl: "40%",
          position: "sticky",
          top: 0,
          zIndex: 99,
          // width: "calc(100% - 5rem)",
        }}
      >
        <Typography variant="subtitle2SemiBold" color="white">
          SMP - Ingest jobs & Customer details
        </Typography>

        <CloseIcon
          sx={{
            height: "24px",
            width: "24px",
            color: "white",
            cursor: "pointer",
          }}
          onClick={handleEditModeClose}
        />
      </Box>

      {isFormDetailsLoading ? (
        <Box>
          <CircularProgress color="inherit" />
        </Box>
      ) : (
        <Box
          sx={{
            mx: 22,
            backgroundColor: "white",
            px: 6,
            py: 8.5,
            height: "calc(100vh - 11rem)",
            overflowY: "scroll",
            // height: "100%",
            // height: "100%",
          }}
        >
          <Typography variant="subtitle2SemiBold" color="plainGray.700">
            Overview
          </Typography>
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: 3,
              width: "100%",
            }}
          >
            <IrisTextField
              className="search-box"
              placeholder="Enter Customer name"
              value={formState.customerName}
              fieldLabel="Customer name"
              required
              onChange={(e) =>
                setFormState((prevState) => ({
                  ...prevState,
                  customerName: e.target.value,
                }))
              }
              //   onChange={(e) => setSearchString(e.target.value)}
              //   onKeyDown={(e) => handleUserSearchInput(e)}
              sx={{
                // width: "805px",
                width: "420px",
                "& .MuiInputBase-root": {
                  paddingLeft: "12px",
                  backgroundColor: "white",
                },
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: "coolGray.200",
                  borderRadius: "4px 4px 0 0",
                },
                "& .MuiInputBase-input": {
                  paddingLeft: "0px",
                },
                "& .MuiFormLabel-asterisk": {
                  color: "error.main",
                },
              }}
              mergeHelperTextElement={false}
            />
            <IrisSelect
              options={[
                {
                  display: "Transportation & Logistics",
                  value: "Transportation & Logistics",
                },
                {
                  display: "Retail & Customer Service",
                  value: "Retail & Customer Service",
                },
                { display: "Healthcare", value: "Healthcare" },
                {
                  display: "Warehousing & Material Handling",
                  value: "Warehousing & Material Handling",
                },
                {
                  display: "Software & Technology",
                  value: "Software & Technology",
                },
                {
                  display: "Administrative & Support",
                  value: "Administrative & Support",
                },
                { display: "Sales", value: "Sales" },
                { display: "Food Service", value: "Food Service" },
                {
                  display: "Automotive Mechanics & Repair",
                  value: "Automotive Mechanics & Repair",
                },
              ]}
              isMulti={true}
              selectedValues={formState.jobCategory}
              showSearch={true}
              onSelect={(opt) => {
                setFormState((prevState) => ({
                  ...prevState,
                  jobCategory: opt,
                }));
              }}
              width={"420px"}
              fieldLabel="Job Categories"
              placeholder="Select Job Categories"
              //@ts-ignore
              mergeHelperTextElement={false}
              sx={{ backgroundColor: "#ffffff" }}
              searchPlaceHolder="Search Job Categories"
              required
            />
            <IrisTextField
              className="search-box"
              placeholder="Enter brand name"
              value={formState.brandName}
              fieldLabel="Brand name"
              onChange={(e) =>
                setFormState((prevState) => ({
                  ...prevState,
                  brandName: e.target.value,
                }))
              }
              sx={{
                width: "420px",
                "& .MuiInputBase-root": {
                  paddingLeft: "12px",
                  backgroundColor: "white",
                },
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: "coolGray.200",
                  borderRadius: "4px 4px 0 0",
                },
                "& .MuiInputBase-input": {
                  paddingLeft: "0px",
                },
              }}
              mergeHelperTextElement={false}
            />

            <IrisSelect
              options={[{ display: "United States", value: "United States" }]}
              selectedValues={formState.country}
              //TO-DO:: Add Country form available coutnry list right now hardcoded to usa
              // showSearch={true}
              // onSelect={(opt) => {
              //   setFormState((prevState) => ({
              //     ...prevState,
              //     country: opt,
              //   }));
              // }}
              width={"420px"}
              fieldLabel="Country / Region"
              placeholder="Select Country"
              disabled={true}
              required
              //@ts-ignore
              mergeHelperTextElement={false}
              sx={{ backgroundColor: "#ffffff" }}
              searchPlaceHolder="Search Country"
            />

            <IrisTextField
              className="search-box"
              placeholder="Enter ATS name"
              value={formState.atsName}
              fieldLabel="ATS name"
              onChange={(e) =>
                setFormState((prevState) => ({
                  ...prevState,
                  atsName: e.target.value,
                }))
              }
              required
              sx={{
                width: "420px",
                "& .MuiInputBase-root": {
                  paddingLeft: "12px",
                  backgroundColor: "white",
                },
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: "coolGray.200",
                  borderRadius: "4px 4px 0 0",
                },
                "& .MuiInputBase-input": {
                  paddingLeft: "0px",
                },
              }}
              mergeHelperTextElement={false}
            />
          </Box>
          <Box
            className="uploadBoxContainer"
            sx={{ display: "flex", flexDirection: "column", gap: 3, my: 2 }}
          >
            <Typography variant="subtitle2SemiBold" color="plainGray.700">
              Upload company logo( or Brand){" "}
            </Typography>
            <Box
              sx={{
                border: "1px dashed",
                borderColor: "border.main",
                borderRadius: "8px",
                px: 1,
                py: 2,
                display: "flex",
                alignItems: "center",
                flexDirection: "column",
                gap: 1,
              }}
            >
              <UploadIcon />
              <Typography variant="subtitle2regular" color="plainGray.700">
                Click this area to upload
              </Typography>
              <Typography variant="body2Regular" color="plainGray.700">
                File type: .pdf, .jpeg, .png
              </Typography>
            </Box>
          </Box>
          <Box
            className="importJobInputContainer"
            sx={{ display: "flex", flexDirection: "column", gap: 2 }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Typography variant="subtitle2SemiBold" color="plainGray.700">
                Import Jobs
              </Typography>
              <IrisTooltip
                title="Import Jobs via XML feed URL"
                placement="top"
                arrow
                arrowColor="white"
              >
                <InfoIcon
                  sx={{ color: "icon.main", height: "16px", width: "16px" }}
                />
              </IrisTooltip>
            </Box>
            <Box
              sx={{
                display: "grid",
                gridGap: "8px",
                gridTemplateColumns: "repeat(12, 1fr)",
              }}
            >
              <Box sx={{ gridColumnStart: 1, gridColumnEnd: 12 }}>
                <IrisTextField
                  className="importJobInput"
                  placeholder="Enter URL*"
                  value={formState.jobUrl}
                  onChange={(e) =>
                    setFormState((prevState) => ({
                      ...prevState,
                      jobUrl: e.target.value,
                    }))
                  }
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <Button
                          sx={{
                            backgroundColor: "#E3F2FD",
                            "&:hover": {
                              backgroundColor: "primary.main",
                            },
                            "&.Mui-disabled": {
                              backgroundColor: "background.light",
                              cursor: "not-allowed !important",
                              pointerEvents: "auto",
                            },
                            m: 0,
                            height: "40px",
                          }}
                          onClick={handleFeedMapping}
                          disabled={formState.jobUrl === ""}
                        >
                          <Typography
                            variant="body1Medium"
                            color="#1565C0"
                            sx={{
                              "&.Mui-disabled": { color: "#1565C0 !important" },
                              ".MuiButton-root:not(.Mui-disabled):hover &": {
                                color: "white",
                              },
                            }}
                          >
                            Map Feed
                          </Typography>
                        </Button>
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    "& .MuiInputBase-root": {
                      p: 0,
                    },
                  }}
                  mergeHelperTextElement={false}
                />
              </Box>

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  gridColumnStart: 12,
                  gridColumnEnd: 13,
                }}
              >
                <Button
                  onClick={() => setShowMapping(!showMapping)}
                  sx={{
                    minWidth: "auto",
                    p: 1,
                    transform: showMapping ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform 0.3s ease-in-out",
                  }}
                  disabled={
                    formState.jobUrl === "" ||
                    !jobFeedMapping?.expected_mapping ||
                    !formState.schemaMappings
                  }
                >
                  {isFeedMappingLoading ? (
                    <CircularProgress size={24} />
                  ) : (
                    <KeyboardArrowDownIcon
                      sx={{ height: "24px", width: "24px" }}
                    />
                  )}
                </Button>
              </Box>
            </Box>
            {isenterManual && !isAddManualFeed && (
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 1,
                  p: 3,
                  alignItems: "center",
                  border: "1px solid",
                  borderColor: "border.main",
                  borderRadius: "8px",
                }}
              >
                <Typography variant="subtitle2Regular" color="plainGray.700">
                  We weren't able to automap the feed.
                </Typography>
                <Typography variant="subtitle2Regular" color="plainGray.700">
                  Please make sure that the provided URL is correct or map
                </Typography>
                <Typography variant="subtitle2Regular" color="plainGray.700">
                  the feed manually to continue.
                </Typography>
                <Button
                  variant="contained"
                  color="primary"
                  sx={{ maxWidth: "150px" }}
                  onClick={() => {
                    setIsAddManualFeed(true);
                    setIsEnterManual(false);
                    if (!selectedClient && !formState.schemaMappings) {
                      setFeedSchemaMappingMetadata(FEED_MAPPING_FIELDS);
                    }
                  }}
                >
                  Enter Manually
                </Button>
              </Box>
            )}
            {isAddManualFeed ? (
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
                    {feedSchemaMappingMetadata.map((field, index) => {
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
                            {field.label}
                            {(field?.mandatory ||
                              (isDateFieldMapped &&
                                field.dbField === "dateFormat")) &&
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
                            value={field.mappedKeyValue || ""}
                            mergeHelperTextElement={false}
                            sx={{
                              gridColumnStart: 8,
                              gridColumnEnd: 12,
                              minWidth: "240px",
                            }}
                            onChange={(e) => hnadleFeedMapInputChange(e, field)}
                            placeholder={`Enter ${field.label}`}
                          />
                        </Box>
                      );
                    })}
                  </Box>
                </Box>
              </Box>
            ) : (
              <Box
                className="showMappedJobsContainer"
                sx={{
                  display: "flex",
                  gap: 2,
                  flexDirection: "row",
                  // height: "100%",
                  maxHeight: showMapping ? "900px" : "0px",
                  transition: "max-height 0.3s ease-in-out",
                  opacity: showMapping ? 1 : 0,
                  visibility: showMapping ? "visible" : "hidden",
                  overflow: "hidden",
                  border: "1px solid",
                  borderColor: "border.main",
                  borderRadius: "8px",
                  p: showMapping ? 4 : 0,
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
                    {feedSchemaMappingMetadata.map((field, index) => {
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
                            {field.label}
                            {(field?.mandatory ||
                              (isDateFieldMapped &&
                                field.dbField === "dateFormat")) &&
                              "*"}
                          </Typography>
                          <ArrowForwardIcon
                            sx={{
                              gridColumnStart: 6,
                              gridColumnEnd: 8,
                              justifySelf: "center",
                            }}
                          />
                          {isFeedMappingLoading ? (
                            <Skeleton
                              variant="rectangular"
                              width={"100%"}
                              height={"48px"}
                            />
                          ) : (
                            <IrisSelect
                              options={
                                field.dbField === "dateFormat"
                                  ? DATE_FORMATS
                                  : nodesState.allNodes
                              }
                              selectedValues={
                                field.mappedKeyValue
                                  ? [
                                      {
                                        display: field.mappedKeyValue,
                                        value: field.mappedKeyValue,
                                      },
                                    ]
                                  : []
                              }
                              showSearch={true}
                              mergeHelperTextElement={false}
                              width={"100%"}
                              sx={{
                                gridColumnStart: 8,
                                gridColumnEnd: 12,
                                minWidth: "120px",
                              }}
                              onSelect={(opt) =>
                                handleFeedMapChange(opt, field)
                              }
                            />
                          )}
                        </Box>
                      );
                    })}
                  </Box>
                </Box>
                <Box
                  className="unMappedNodesContainer"
                  sx={{
                    flex: 4,
                    border: "1px solid",
                    borderColor: "border.main",
                    borderRadius: "8px",
                    overflowY: "scroll",
                    //   p: 1,
                  }}
                >
                  <Box
                    className="unMappedNodesHeader"
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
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
                      variant="subtitle2SemiBold"
                      color="plainGray.700"
                    >
                      Unmapped Feed Nodes
                    </Typography>
                  </Box>
                  <Box className="unMappedNodesBody">
                    {nodesState.unmappedNodes.map((node, index) => (
                      <Typography
                        key={index}
                        variant="subtitle2Regular"
                        color="plainGray.700"
                        sx={{
                          p: 1,
                        }}
                      >
                        {node.display}
                      </Typography>
                    ))}
                  </Box>
                </Box>
              </Box>
            )}
          </Box>
          <Box sx={{ mt: 4 }}>
            <Typography variant="subtitle2SemiBold" color="plainGray.700">
              Application Complexity score
            </Typography>
            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                gap: 3,
                width: "100%",
                mt: 2,
              }}
            >
              <IrisSelect
                options={[
                  { display: "Yes", value: "true" },
                  { display: "No", value: "false" },
                ]}
                selectedValues={
                  formState.applicationFormComplexity.loginRequired
                    ? [{ display: "Yes", value: "true" }]
                    : [{ display: "No", value: "false" }]
                }
                onSelect={(opt) =>
                  setFormState((prevState) => ({
                    ...prevState,
                    applicationFormComplexity: {
                      ...prevState.applicationFormComplexity,
                      loginRequired: opt[0]?.value,
                    },
                  }))
                }
                width={"420px"}
                fieldLabel="Login Required"
                placeholder="Select if Login Required"
                //@ts-ignore
                mergeHelperTextElement={false}
                sx={{ backgroundColor: "#ffffff" }}
              />

              <IrisSelect
                options={[
                  { display: "0", value: "0" },
                  { display: "1", value: "1" },
                  { display: "2", value: "2" },
                  { display: "3", value: "3" },
                  { display: "4", value: "4" },
                  { display: "5", value: "5" },
                ]}
                selectedValues={[
                  {
                    display:
                      formState.applicationFormComplexity.numberOfPagesInApplicationForm.toString(),
                    value:
                      formState.applicationFormComplexity.numberOfPagesInApplicationForm.toString(),
                  },
                ]}
                onSelect={(opt) => {
                  setFormState((prevState) => ({
                    ...prevState,
                    applicationFormComplexity: {
                      ...prevState.applicationFormComplexity,
                      numberOfPagesInApplicationForm: opt[0]?.value,
                    },
                  }));
                }}
                width={"420px"}
                fieldLabel="Number of pages in the Application Form"
                placeholder="Select Number of pages"
                //@ts-ignore
                mergeHelperTextElement={false}
                sx={{ backgroundColor: "#ffffff" }}
              />
              <IrisSelect
                options={[
                  { display: "0", value: "0" },
                  { display: "1", value: "1" },
                  { display: "2", value: "2" },
                  { display: "3", value: "3" },
                  { display: "4", value: "4" },
                  { display: "5", value: "5" },
                ]}
                selectedValues={[
                  {
                    display:
                      formState.applicationFormComplexity.numberOfDocumentsToUpload.toString(),
                    value:
                      formState.applicationFormComplexity.numberOfDocumentsToUpload.toString(),
                  },
                ]}
                onSelect={(opt) => {
                  setFormState((prevState) => ({
                    ...prevState,
                    applicationFormComplexity: {
                      ...prevState.applicationFormComplexity,
                      numberOfDocumentsToUpload: opt[0]?.value,
                    },
                  }));
                }}
                width={"420px"}
                fieldLabel="Number of documents required to be uploaded"
                placeholder="Select Number of documents"
                //@ts-ignore
                mergeHelperTextElement={false}
                sx={{ backgroundColor: "#ffffff" }}
              />
            </Box>
          </Box>
        </Box>
      )}
      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          position: "fixed",
          bottom: 0,
          right: 0,
          width: "calc(100vw - 5rem)",
          padding: "1rem",
          backgroundColor: "white",
          borderTop: "1px solid",
          borderColor: "border.main",
          zIndex: 99,
          gap: 2,
        }}
      >
        <Button
          variant="contained"
          onClick={handleEditModeClose}
          sx={{
            minWidth: "120px",
            backgroundColor: "background.light",
            color: "text.darker",
          }}
        >
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={handleSubmit}
          sx={{ minWidth: "120px", backgroundColor: "#2196F3" }}
          disabled={!checkForMandotoryFields()}
        >
          {selectedClient ? "Update" : "Submit"}
        </Button>
      </Box>
    </Box>
  );
};

export default AddOrEditCustomer;
