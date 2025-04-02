import { Button, Menu, MenuItem, Typography } from "@mui/material";
import { useRef, useState } from "react";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
const BooleanSelect = ({ options, value, onChange }) => {
    const [open, setOpen] = useState(false);
    const anchorRef = useRef(null);
  
    const handleToggle = () => {
      setOpen((prevOpen) => !prevOpen);
    };
  
    const handleClose = (event) => {
      if (anchorRef.current && anchorRef.current.contains(event.target)) {
        return;
      }
      setOpen(false);
    };
  
    const handleOptionClick = (option) => {
      onChange(option);
      setOpen(false);
    };
  
    return (
      <>
        <Button
          ref={anchorRef}
          onClick={handleToggle}
          sx={{
            height: "32px",
            backgroundColor: "white",
            border: "1px solid",
            borderColor: "coolGray.200",
            borderRadius: "4px",
            justifyContent: "space-between",
            textTransform: "none",
            color: "text.dark",
            "&:hover": {
              backgroundColor: "white",
            },
          }}
          endIcon={!open ? <ExpandMoreIcon /> : <ExpandLessIcon />}
        >
          <Typography variant="body2Medium" color="text.dark">
            {value.display}
          </Typography>
        </Button>
        <Menu
          anchorEl={anchorRef.current}
          open={open}
          onClose={handleClose}
          PaperProps={{
            sx: {
              width: "114px",
              mt: 1,
              boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.15)",
            },
          }}
        >
          {options.map((option) => (
            <MenuItem
              key={option.display}
              selected={option.value === value.value}
              onClick={() => handleOptionClick(option)}
              sx={{
                py: 1,
                backgroundColor: option.value === value.value ? "background.light" : "white",
                "&:hover": {
                  backgroundColor: "background.light",
                },
              }}
            >
              <Typography variant="body2Medium">{option.display}</Typography>
            </MenuItem>
          ))}
        </Menu>
      </>
    );
  };
  export default BooleanSelect;