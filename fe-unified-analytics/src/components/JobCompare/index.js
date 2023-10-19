import React from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import HCBellcurve from "highcharts/modules/histogram-bellcurve";

import { formatNumberThousandSeparated } from "../../utils/helpers";
import { CURRENCY_SIGN_TO_KEY_MAP } from "../../constants/AppConstants";

import Modal from "../common/Modal";
import Dialog from "../common/Dialog";
import { getChartDataOptions } from "./helpers";

HCBellcurve(Highcharts);

const JobCompare = ({ modalData, onClose }) => {
  const { row, value, currency } = modalData;

  const title = "Compensation positioning";
  const avgMedianCompensation =
    row["inbound_norm_jobs.avg_median_market_rate"]["value"];
  const job = row["inbound_norm_jobs.job_title"]["value"];
  const avgMinMarketCompensation = row["inbound_norm_jobs.avg_min_market_rate"]["value"];;
  const avgMaxMarketCompensation = row["inbound_norm_jobs.avg_max_market_rate"]["value"];;
  const subText = (
    <div
      style={{
        color: "#6B7280",
        fontSize: "0.9rem",
        fontStyle: "normal",
        fontWeight: 400,
        paddingLeft: "1.5rem",
        paddingRight: "1.5rem",
      }}
    >
      Typical compensation ranges from{" "}
      {formatNumberThousandSeparated(
        avgMinMarketCompensation,
        CURRENCY_SIGN_TO_KEY_MAP[currency]
      )}{" "}
      to{" "}
      {formatNumberThousandSeparated(
        avgMaxMarketCompensation,
        CURRENCY_SIGN_TO_KEY_MAP[currency]
      )}{" "}
      for <span style={{ fontWeight: 600 }}>{job}</span> job
    </div>
  );

  const chartDataOptions = getChartDataOptions({
    value,
    currency,
    avgMedianCompensation,
    avgMinMarketCompensation,
    avgMaxMarketCompensation,
  });

  return (
    <Modal
      position="center"
      onClose={onClose}
      modalDialogStyle={{ width: "1000px", height: "550px" }}
      modalContentStyle={{
        position: "fixed",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
      }}
    >
      <Dialog
        title={title}
        onClose={onClose}
        dialogContainerStyle={{
          backgroundColor: "white",
          width: "1000px",
          height: "550px",
          minWidth: "1000px",
        }}
      >
        <div>{subText}</div>
        <div style={{ margin: "1.5rem 1.5rem 0rem" }}>
          <HighchartsReact highcharts={Highcharts} options={chartDataOptions} />
        </div>
      </Dialog>
    </Modal>
  );
};

export default JobCompare;
