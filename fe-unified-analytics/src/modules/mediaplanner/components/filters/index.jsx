import { Box, Menu, MenuItem, styled, Typography } from "@mui/material";
import React from "react";
import FilterAltOutlinedIcon from "@mui/icons-material/FilterAltOutlined";
import { IrisSelect } from "@joveo/react-iris";

const CustomMenuItem = styled(MenuItem)(({ theme }) => ({
  minHeight: "20px",
  marginBottom: "4px",
  marginLeft: "4px",
  borderRadius: "4px",
  "&.Mui-focusVisible": {
    backgroundColor: "transparent",
  },
  "&.Mui-selected": {
    color: "#303F9F",
  },
  "&:hover": {
    backgroundColor: "#EDF2F7",
  },
}));

const CustomMenu = styled(Menu)(({ theme }) => ({
  "& .MuiMenu-paper": {
    borderRadius: "4px",
    width: "206px",
    padding: "0px 8px",
    boxShadow:
      "0px 4px 6px 0px rgba(0, 0, 0, 0.10), 0px 2px 4px 0px rgba(0, 0, 0, 0.06)",
  },
}));
const Filter = () => {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [currentActiveFilter, setCurrentActiveFilter] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleOpen = (event) => {
    console.log(event.currentTarget, "event.currentTarget", event);
    setAnchorEl(event.currentTarget);
    setCurrentActiveFilter(event.currentTarget.dataset.filter);
  };
  const filterList = [
    {
      label: "Category",
      field: "category",
      filterOptions: [
        {
          display: "All",
          value: "all",
        },
        {
          display: "Category 2",
          value: "category2",
        },
        {
          display: "Category 3",
          value: "category3",
        },
      ],
      template: "MULTI_SELECT",
    },
    {
      label: "Location",
      field: "location",
      filterOptions: [
        {
          display: "All",
          value: "all",
        },
        {
          display: "Location 2",
          value: "location2",
        },
        {
          display: "Location 3",
          value: "location3",
        },
      ],
      template: "MULTI_SELECT",
    },
  ];
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
      <FilterAltOutlinedIcon sx={{ color: "primary.main", mt: 2 }} />
      {filterList.map((filter) => (
        <IrisSelect
          options={filter.filterOptions}
          selectedValues={currentActiveFilter}
          onSelect={(opt) => console.log("opt", opt)}
          width={"180px"}
          placeholder={filter.label}
          mergeHelperTextElement={false}
          isMulti={true}
          showSearch={true}
          searchPlaceHolder={`Search ${filter.label}`}
          MenuProps={{
            PaperProps: {
              sx: {
                "&.MuiPaper-root": {
                  mt: 1.5,
                  ml: 4.75,
                },
              },
            },
          }}
          sx={{
            "& .MuiInputBase-root": {
              backgroundColor: "#ffffff",
              border: 0,
              pl: 0,
              pr: 0,
            },
            "& .MuiTypography-root": {
              color: "text.dark",
            },
            "& .MuiSelect-select": {
              border: 0,
              boxShadow: "none",
              padding: 0,
            },
            "& .MuiOutlinedInput-notchedOutline": {
              border: "1px solid",
              borderColor: "border.light",
              p: 2,
            },

            "& .MuiInputBase-input": {
              color: "#FFFFFF",
              p: 0,
              m: 0,
              pr: 0,
              pl: 0,
            },
            "& .MuiSelect-icon": {
              color: "#FFFFFF",
            },
          }}
        />

        /* <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 1,
              border: "1px solid",
              borderColor: "border.light",
              px: 2,
              py: 1,
              borderRadius: 1,
              cursor: "pointer",
            }}
          >
            <Typography
              variant="body1Medium"
              color="text.dark"
              onClick={handleOpen}
            >
              {filter.label}
            </Typography>
          </Box>
          <CustomMenu
            id="basic-menu"
            anchorEl={anchorEl}
            open={open}
            onClose={() => setAnchorEl(null)}
          >
            {filter.filterOptions.map((option) => {
              return (
                <CustomMenuItem
                  selected={
                    currentActiveFilter === filter.value
                    //  !!quickFilters.find(
                    //    (item) =>
                    //      item.field === filter.field
                    //  )
                  }
                  dense
                  onClick={(e) => console.log(e, filter)}
                  key={option.label}
                >
                  <Typography variant="body1Regular" color="plainGray.700">
                    {option.label}
                  </Typography>
                </CustomMenuItem>
              );
            })}
          </CustomMenu> */
      ))}
    </Box>
  );
};

export default Filter;
