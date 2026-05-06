import React from "react";
import { Tooltip, tooltipClasses } from "@mui/material";
import { styled } from "@mui/material/styles";

const StyledTooltip = styled(({ className, ...props }) => (
  <Tooltip {...props} arrow classes={{ popper: className }} />
))(() => ({
  [`& .${tooltipClasses.tooltip}`]: {
    backgroundColor: "#ffffff",
    color: "#1a202c",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    padding: "12px 14px",
    fontSize: "12px",
    lineHeight: 1.5,
    fontFamily: '"San Francisco", sans-serif',
    fontWeight: 400,
    boxShadow: "0 8px 24px rgba(15, 23, 42, 0.12)",
    maxWidth: 280,
  },
  [`& .${tooltipClasses.arrow}`]: {
    color: "#ffffff",
    "&::before": {
      border: "1px solid #e2e8f0",
    },
  },
}));

const TitleBlock = ({ title, body, footer }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
    {title && (
      <div style={{ display: "flex", alignItems: "center", gap: 6, fontWeight: 600 }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" stroke="#94a3b8" strokeWidth="1.5" />
          <path
            d="M12 8h.01M11 12h1v4h1"
            stroke="#94a3b8"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span>{title}</span>
      </div>
    )}
    {body && <div style={{ color: "#475569" }}>{body}</div>}
    {footer && <div style={{ color: "#1d4ed8", marginTop: 4 }}>{footer}</div>}
  </div>
);

const InfoTooltip = ({ title, body, footer, children, placement = "bottom-start" }) => {
  return (
    <StyledTooltip
      placement={placement}
      title={<TitleBlock title={title} body={body} footer={footer} />}
    >
      <span>{children}</span>
    </StyledTooltip>
  );
};

export default InfoTooltip;
