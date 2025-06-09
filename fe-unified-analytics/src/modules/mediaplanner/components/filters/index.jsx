import {
  Box,
  Typography,
  Popover,
  Checkbox,
  TextField,
  Button,
  Chip,
  InputAdornment,
  Tooltip,
  Badge,
} from "@mui/material";
import React, { useState, useEffect, useRef } from "react";
import FilterAltOutlinedIcon from "@mui/icons-material/FilterAltOutlined";
import SearchIcon from "@mui/icons-material/Search";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { IrisTooltip } from "@joveo/react-iris";

// Custom multiselect filter component
const CustomMultiSelect = ({
  options,
  label,
  onApplyFilter,
  initialSelectedOptions = [],
}) => {
  // Get all individual options (excluding "all" option)
  const getAllIndividualOptions = () =>
    options.filter((opt) => opt.value !== "all");

  // Set default to all individual options if no initial selection provided
  const defaultSelection =
    initialSelectedOptions.length > 0
      ? initialSelectedOptions
      : getAllIndividualOptions();

  const [isOpen, setIsOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [selectedOptions, setSelectedOptions] = useState(defaultSelection);
  const [tempSelectedOptions, setTempSelectedOptions] =
    useState(defaultSelection);
  const anchorRef = useRef(null);
  const popoverRef = useRef(null);

  // Update selected options if initialSelectedOptions changes
  useEffect(() => {
    setSelectedOptions(initialSelectedOptions);
    setTempSelectedOptions(initialSelectedOptions);
  }, [initialSelectedOptions]);

  // Filter options based on search
  const filteredOptions = options.filter((option) =>
    option.display.toLowerCase().includes(searchValue.toLowerCase())
  );

  // Handle checkbox change
  const handleCheckboxChange = (option) => {
    if (option.value === "all") {
      // If "All" is clicked
      const allIndividualOptions = options.filter((opt) => opt.value !== "all");
      const allSelected =
        tempSelectedOptions.length === allIndividualOptions.length;

      if (allSelected) {
        // If all are selected, uncheck all
        setTempSelectedOptions([]);
      } else {
        // If not all are selected, select all
        setTempSelectedOptions(allIndividualOptions);
      }
    } else {
      // Handle individual option selection
      const isSelected = tempSelectedOptions.some(
        (selected) => selected.value === option.value
      );

      if (isSelected) {
        // Remove the option
        setTempSelectedOptions(
          tempSelectedOptions.filter(
            (selected) => selected.value !== option.value
          )
        );
      } else {
        // Add the option
        setTempSelectedOptions([...tempSelectedOptions, option]);
      }
    }
  };

  // Get "All" checkbox state
  const getAllCheckboxState = () => {
    const allIndividualOptions = options.filter((opt) => opt.value !== "all");
    const selectedCount = tempSelectedOptions.length;
    const totalCount = allIndividualOptions.length;

    if (selectedCount === 0) {
      return { checked: false, indeterminate: false };
    } else if (selectedCount === totalCount) {
      return { checked: true, indeterminate: false };
    } else {
      return { checked: false, indeterminate: true };
    }
  };

  // Handle apply filter
  const handleApplyFilter = () => {
    setSelectedOptions(tempSelectedOptions);
    onApplyFilter(tempSelectedOptions);
    setIsOpen(false);
    setSearchValue("");
  };

  // Handle click outside
  const handleClose = () => {
    setIsOpen(false);
    setSearchValue("");
    // Reset temp selections to match actual selections
    setTempSelectedOptions(selectedOptions);
  };

  // Handle toggle
  const handleToggle = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      // Initialize temp selections with current selections when opening
      setTempSelectedOptions(selectedOptions);
    }
  };

  // Generate filter label text
  const getFilterLabelText = () => {
    const allIndividualOptions = options.filter((opt) => opt.value !== "all");
    const allSelected = selectedOptions.length === allIndividualOptions.length;

    if (selectedOptions.length === 0) {
      return label;
    } else if (allSelected && allIndividualOptions.length > 0) {
      return `${label} : All`;
    } else if (selectedOptions.length === 1) {
      return `${label} : ${selectedOptions[0].display}`;
    } else {
      return `${label} : ${selectedOptions[0].display}, +${
        selectedOptions.length - 1
      }`;
    }
  };

  // Handle chip delete (remove filter)
  const handleChipDelete = (optionToRemove) => {
    const newSelection = selectedOptions.filter(
      (option) => option.value !== optionToRemove.value
    );
    setSelectedOptions(newSelection);
    onApplyFilter(newSelection);
  };

  return (
    <Box sx={{ position: "relative" }}>
      <Box
        ref={anchorRef}
        onClick={handleToggle}
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          border: "1px solid",
          borderColor: "border.light",
          borderRadius: "4px",
          p: 1,
          px: 2,
          gap: 2,
          // maxWidth: "256px",
          // overflow: "hidden",
          // textOverflow: "ellipsis",
          // whiteSpace: "nowrap",
          cursor: "pointer",
          backgroundColor: "#fff",
          "&:hover": {
            borderColor: "primary.main",
          },
        }}
      >
        <Typography variant="body1Medium" color="text.dark">
          {getFilterLabelText()}
        </Typography>
        <KeyboardArrowDownIcon color="action" />
      </Box>

      <Popover
        open={isOpen}
        anchorEl={anchorRef.current}
        onClose={handleClose}
        ref={popoverRef}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "left",
        }}
        PaperProps={{
          sx: {
            width: "250px",
            maxHeight: "400px",
            display: "flex",
            flexDirection: "column",
            padding: 0,
            overflow: "hidden",
          },
        }}
      >
        {/* Header with label and search - fixed at top */}
        <Box
          sx={{
            position: "sticky",
            top: 0,
            backgroundColor: "white",
            zIndex: 1,
          }}
        >
          <Box sx={{ position: "relative" }}>
            <Typography
              variant="subtitle2Medium"
              color="text.dark"
              sx={{
                p: 2,
              }}
            >
              {label}
            </Typography>
            <Box
              sx={{
                borderTop: "1px solid",
                borderBottom: "1px solid",
                borderColor: "border.light",
              }}
            >
              <TextField
                placeholder={`Search ${label}`}
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                fullWidth
                size="small"
                variant="outlined"
                sx={{
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": {
                      border: "none",
                    },
                    "&:hover fieldset": {
                      border: "none",
                    },
                    "&.Mui-focused fieldset": {
                      border: "none",
                    },
                  },
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon
                        color="action"
                        sx={{ height: "16px", width: "16px" }}
                      />
                    </InputAdornment>
                  ),
                  style: { fontFamily: "San Francisco" },
                  sx: {
                    "& ::placeholder": {
                      typography: "body1Regular",
                      color: "text.secondary",
                      opacity: 1,
                    },
                    "& .MuiOutlinedInput-notchedOutline": {
                      border: "none",
                    },
                  },
                }}
              />
            </Box>
          </Box>
        </Box>

        {/* Options with checkboxes - scrollable */}
        <Box sx={{ flexGrow: 1, overflowY: "auto", py: 1 }}>
          {filteredOptions.length > 0 ? (
            filteredOptions.map((option) => (
              <Box
                key={option.value}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  py: 0.5,
                  "&:hover": {
                    backgroundColor: "background.light",
                  },
                  borderRadius: "4px",
                  px: 1,
                }}
              >
                <Checkbox
                  checked={
                    option.value === "all"
                      ? getAllCheckboxState().checked
                      : tempSelectedOptions.some(
                          (selected) => selected.value === option.value
                        )
                  }
                  indeterminate={
                    option.value === "all"
                      ? getAllCheckboxState().indeterminate
                      : false
                  }
                  onChange={() => handleCheckboxChange(option)}
                  size="small"
                />
                <Tooltip
                  title={option.display}
                  placement="right"
                  arrow
                  PopperProps={{
                    container: document.body,
                  }}
                >
                  <Typography
                    variant="body1Regular"
                    sx={{
                      cursor: "pointer",
                      maxWidth: "240px",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                    onClick={() => handleCheckboxChange(option)}
                  >
                    {option.display}
                  </Typography>
                </Tooltip>
              </Box>
            ))
          ) : (
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ p: 1, textAlign: "center" }}
            >
              No options found
            </Typography>
          )}
        </Box>

        {/* Action buttons - fixed at bottom */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            borderTop: "1px solid",
            borderColor: "border.light",
            position: "sticky",
            bottom: 0,
            backgroundColor: "white",
            zIndex: 1,
          }}
        >
          <Button
            variant="text"
            fullWidth
            size="small"
            onClick={handleApplyFilter}
            sx={{
              p: 1.25,
            }}
          >
            <Typography
              variant="subtitle2Medium"
              color="text.dark"
              sx={{
                textAlign: "center",
                cursor: "pointer",
                "&:hover": {
                  color: "primary.main",
                },
              }}
            >
              Done
            </Typography>
          </Button>
        </Box>
      </Popover>
    </Box>
  );
};

const Filter = ({ mediaPlanData, setFilteredData }) => {
  const [categoryOptions, setCategoryOptions] = useState([]);
  const [locationOptions, setLocationOptions] = useState([]);
  const [selectedCategoryFilters, setSelectedCategoryFilters] = useState([]);
  const [selectedLocationFilters, setSelectedLocationFilters] = useState([]);

  // Calculate active filter count
  const getActiveFilterCount = () => {
    let count = 0;
    if (selectedCategoryFilters.length > 0) count++;
    if (selectedLocationFilters.length > 0) count++;
    return count;
  };

  useEffect(() => {
    if (mediaPlanData?.campaignData?.campaignWiseData) {
      // Extract unique categories
      const uniqueCategories = [
        ...new Set(
          mediaPlanData.campaignData.campaignWiseData
            .filter((campaign) => campaign.category)
            .map((campaign) => campaign.category)
        ),
      ];

      // Extract unique locations
      const uniqueLocations = [
        ...new Set(
          mediaPlanData.campaignData.campaignWiseData
            .filter((campaign) => campaign.location)
            .map((campaign) => campaign.location)
        ),
      ];

      // Create options for category filter
      const categoryOpts = [
        { display: "All Categories", value: "all" },
        ...uniqueCategories.map((category) => ({
          display: category,
          value: category,
        })),
      ];

      // Create options for location filter
      const locationOpts = [
        { display: "All Locations", value: "all" },
        ...uniqueLocations.map((location) => ({
          display: location,
          value: location,
        })),
      ];

      setCategoryOptions(categoryOpts);
      setLocationOptions(locationOpts);

      // Set default selections to all individual options
      const defaultCategorySelection = categoryOpts.filter(
        (opt) => opt.value !== "all"
      );
      const defaultLocationSelection = locationOpts.filter(
        (opt) => opt.value !== "all"
      );

      setSelectedCategoryFilters(defaultCategorySelection);
      setSelectedLocationFilters(defaultLocationSelection);

      // Since all are selected by default, no filtering needed (show all data)
      setFilteredData(null);
    }
  }, [mediaPlanData]);

  const applyFilters = () => {
    if (!mediaPlanData?.campaignData?.campaignWiseData) return;

    // If no filters are applied, reset to show all data
    if (
      selectedCategoryFilters.length === 0 &&
      selectedLocationFilters.length === 0
    ) {
      setFilteredData(null);
      return;
    }

    // Start with all campaign data
    let filteredCampaigns = [...mediaPlanData.campaignData.campaignWiseData];

    // Apply category filter if any
    if (selectedCategoryFilters.length > 0) {
      filteredCampaigns = filteredCampaigns.filter(
        (campaign) =>
          campaign.category &&
          selectedCategoryFilters.some((cat) => cat.value === campaign.category)
      );
    }

    // Apply location filter if any
    if (selectedLocationFilters.length > 0) {
      filteredCampaigns = filteredCampaigns.filter(
        (campaign) =>
          campaign.location &&
          selectedLocationFilters.some((loc) => loc.value === campaign.location)
      );
    }

    // Update the filtered data
    setFilteredData(filteredCampaigns);
  };

  const handleApplyCategoryFilter = (selected) => {
    setSelectedCategoryFilters(selected);
  };

  const handleApplyLocationFilter = (selected) => {
    setSelectedLocationFilters(selected);
  };

  // Apply filters whenever selected filters change
  useEffect(() => {
    applyFilters();
  }, [selectedCategoryFilters, selectedLocationFilters]);

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
      }}
    >
      <Badge
        badgeContent={getActiveFilterCount()}
        color="primary"
        sx={{
          "& .MuiBadge-badge": {
            fontSize: "10px",
            height: "16px",
            minWidth: "16px",
            padding: "0 4px",
          },
        }}
        invisible={getActiveFilterCount() === 0}
      >
        <FilterAltOutlinedIcon sx={{ color: "primary.main" }} />
      </Badge>
      <CustomMultiSelect
        options={categoryOptions}
        label="Category"
        onApplyFilter={handleApplyCategoryFilter}
        initialSelectedOptions={selectedCategoryFilters}
      />
      <CustomMultiSelect
        options={locationOptions}
        label="Location"
        onApplyFilter={handleApplyLocationFilter}
        initialSelectedOptions={selectedLocationFilters}
      />
    </Box>
  );
};

export default Filter;
