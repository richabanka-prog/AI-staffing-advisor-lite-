import { Info } from "lucide-react";

import WidgetLoader from "../../../../../../../../components/common/WidgetLoader";

import { Card, Body, Label, ValueText, BandwidthStrip, StripText, EmptyMsg } from "./styles";

const normalizeBandwidth = (status) => {
  if (!status) return null;
  const s = String(status).toLowerCase().trim();
  if (s === "under-utilized" || s === "under utilized") return "underutilized";
  return s;
};

const ManagerAndTeamCard = ({ data, isLoading = false }) => {
  if (isLoading) {
    return (
      <Card>
        <WidgetLoader style={{ minHeight: 140 }} />
      </Card>
    );
  }

  const row = data?.[0];
  if (!row) {
    return (
      <Card>
        <EmptyMsg>No data available</EmptyMsg>
      </Card>
    );
  }

  const managerName = row.manager_name || "—";
  const teamMembers = row.team_members ?? "—";
  const bandwidth = normalizeBandwidth(row.bandwidth_status);

  return (
    <Card>
      <Body>
        <Label>Manager</Label>
        <ValueText>{managerName}</ValueText>
        <Label>Total team members</Label>
        <ValueText>{teamMembers}</ValueText>
      </Body>
      {bandwidth ? (
        <BandwidthStrip $status={bandwidth}>
          <Info size={14} />
          <span>
            Your bandwidth : <StripText>{row.bandwidth_status}</StripText>
          </span>
        </BandwidthStrip>
      ) : null}
    </Card>
  );
};

export default ManagerAndTeamCard;
