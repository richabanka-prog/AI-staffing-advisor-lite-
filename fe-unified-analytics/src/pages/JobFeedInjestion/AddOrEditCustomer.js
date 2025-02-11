import { React, useEffect, useState } from "react";
import { IrisSelect, IrisTextField, IrisTooltip } from "@joveo/react-iris";
import {
  Box,
  Button,
  CircularProgress,
  InputAdornment,
  Skeleton,
  Snackbar,
  Typography,
} from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import InfoIcon from "@mui/icons-material/Info";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import UploadIcon from "./UploadIcon";
import {
  dsLocationClient,
  jobFeedMappingClient,
  mediaPlannerClient,
} from "../../helpers/axiosClient";
import { FEED_MAPPING_FIELDS } from "./contants";
import CloseIcon from "@mui/icons-material/Close";

const AddOrEditCustomer = (props) => {
  const {
    formState,
    setFormState,
    isFormDetailsLoading,
    selectedClient,
    setSelectedClient,
    setIsAddEditMode,
  } = props;
  const [feedSchemaMappingMetadata, setFeedSchemaMappingMetadata] =
    useState(FEED_MAPPING_FIELDS);
  const [snackBarstate, setSnackBarState] = useState({
    open: false,
    message: "",
    type: "",
  });
  const [nodesState, setNodesState] = useState({
    allNodes: [],
    mappedNodes: [],
    unmappedNodes: [],
  });
  const [isCountriesListLoading, setIsCountriesListLoading] = useState(false);
  const [isFeedMappingLoading, setIsFeedMappingLoading] = useState(false);
  const [showMapping, setShowMapping] = useState(false);
  const [jobFeedMapping, setJobFeedMapping] = useState([]);
  const [CountriesList, setCountriesList] = useState([]);
  const [isenterManual, setIsEnterManual] = useState(false);
  const [isAddManualFeed, setIsAddManualFeed] = useState(false);
  const getCountriesList = async () => {
    setIsCountriesListLoading(true);
    try {
      const response = await dsLocationClient.get();
      if (response.status === 200 && response.data) {
        let countriesListTemp = [];
        response.data?.forEach((country) => {
          countriesListTemp.push({
            display: country.country,
            value: country.country,
          });
        });
        setCountriesList(countriesListTemp);
        setIsCountriesListLoading(false);
      }
    } catch (error) {
      console.log(error);
    }
  };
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
      if (Number(error.response.data.error_code) === 200) {
        setIsEnterManual(true);
        if (selectedClient && formState.schemaMappings) {
          const updateSchemaMappingMetadata = feedSchemaMappingMetadata.map(
            (field) => {
              field.mappedKeyValue =
                formState?.schemaMappings?.[field.fieldName];
              return field;
            }
          );
          setFeedSchemaMappingMetadata(updateSchemaMappingMetadata);
        }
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
    const unmappedKeys = Object.entries(feedData.expected_mapping)
      .filter(([key, value]) => value === "")
      .map(([key]) => ({ display: key, value: key }));
    if (selectedClient && formState.schemaMappings) {
      const updateSchemaMappingMetadata = feedSchemaMappingMetadata.map(
        (field) => {
          field.mappedKeyValue = formState?.schemaMappings?.[field.fieldName];
          return field;
        }
      );
      setFeedSchemaMappingMetadata(updateSchemaMappingMetadata);
    } else {
      const updateSchemaMappingMetadata = feedSchemaMappingMetadata.map(
        (field) => {
          const matchingEntry = Object.entries(feedData?.expected_mapping).find(
            ([key, value]) => value === field.dbField
          );

          return {
            ...field,
            mappedKeyValue: matchingEntry ? matchingEntry[0] : null,
          };
        }
      );
      setFeedSchemaMappingMetadata(updateSchemaMappingMetadata);
    }

    setNodesState((prevState) => ({
      ...prevState,
      allNodes: allNodes,
      unmappedNodes: unmappedKeys,
    }));
  };
  const handleFeedMapChange = (option, field) => {
    const feedMeetaTemp = [
      ...feedSchemaMappingMetadata.map((metaField) => {
        if (metaField.fieldName === field.fieldName) {
          metaField.mappedKeyValue = option[0].value;
        }
        return metaField;
      }),
    ];
    setFeedSchemaMappingMetadata(feedMeetaTemp);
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
      country: [],
      atsName: "",
      schemaMappings: {},
      applicationFormComplexity: {
        loginRequired: false,
        numberOfPagesInApplicationForm: 0,
        numberOfDocumentsToUpload: 0,
      },
    });
  };
  const checkForMandotoryFields = () => {
    const mandatoryFields = ["customerName", "country", "atsName"];
    const missingFields = mandatoryFields.filter((field) => !formState[field]);

    const missingFieldsInFeedMap = feedSchemaMappingMetadata.filter(
      (field) => field?.mandatory && !field.mappedKeyValue
    );
    return missingFields.length === 0 && missingFieldsInFeedMap.length === 0;
  };
  const handleSubmit = async () => {
    const postData = {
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
          `/client/${selectedClient}`,
          postData
        );
        if (response.status === 200) {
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
            country: [],
            atsName: "",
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
            country: [],
            atsName: "",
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
      console.log(error);
    }
  };
  useEffect(() => {
    getCountriesList();
  }, []);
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
      {snackBarstate.open && (
        <Snackbar
          open={snackBarstate.open}
          autoHideDuration={6000}
          onClose={() => setSnackBarState({ open: false })}
          message={snackBarstate.message}
        />
      )}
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
                { display: "category1", value: "category1" },
                { display: "category1", value: "category1" },
                { display: "test", value: "test" },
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
              //   onChange={(e) => setSearchString(e.target.value)}
              //   onKeyDown={(e) => handleUserSearchInput(e)}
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
            {isCountriesListLoading ? (
              <Skeleton variant="rectangular" width={"420px"} height={"48px"} />
            ) : (
              <IrisSelect
                options={CountriesList}
                selectedValues={formState.country}
                showSearch={true}
                onSelect={(opt) => {
                  setFormState((prevState) => ({
                    ...prevState,
                    country: opt,
                  }));
                }}
                width={"420px"}
                fieldLabel="Country / Region"
                placeholder="Select Country"
                required
                //@ts-ignore
                mergeHelperTextElement={false}
                sx={{ backgroundColor: "#ffffff" }}
                searchPlaceHolder="Search Country"
              />
            )}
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
              //   onChange={(e) => setSearchString(e.target.value)}
              //   onKeyDown={(e) => handleUserSearchInput(e)}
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
            {/* <IrisSelect
            options={[
              { display: "category1", id: "category1" },
              { display: "category1", id: "category1" },
            ]}
            selectedValues={[]}
            showSearch={true}
            onSelect={(opt) => {
              console.log(opt);
            }}
            width={"420px"}
            fieldLabel="ATS name"
            placeholder="Select ATS name"
            required
            //@ts-ignore
            mergeHelperTextElement={false}
            sx={{ backgroundColor: "#ffffff" }}
            searchPlaceHolder="Search ATS name"
          /> */}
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
                        <Box
                          sx={{
                            backgroundColor: "#E3F2FD",
                            px: 2,
                            py: 1,
                            borderRadius: "4px",
                            cursor: "pointer",
                          }}
                          onClick={handleFeedMapping}
                        >
                          <Typography variant="body1Medium" color="#1565C0">
                            Map feeds
                          </Typography>
                        </Box>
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
                  We weren’t able to automap the feed.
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
                  // height: "100%",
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
                            {field?.mandatory && "*"}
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
                            // display: "flex",
                            // justifyContent: "space-around",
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
                              // flex: 3,
                              gridColumnStart: 2,
                              gridColumnEnd: 6,
                            }}
                          >
                            {field.label}
                            {field?.mandatory && "*"}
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
                              options={nodesState.allNodes}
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
              Application Complexitiy score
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
                fieldLabel="Number of documnets required to be uploaded"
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
