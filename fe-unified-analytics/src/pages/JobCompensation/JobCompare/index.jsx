import React from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import HCBellcurve from "highcharts/modules/histogram-bellcurve";


import Modal from "../../../components/common/Modal";
import Dialog from "../../../components/common/Dialog";

import { getChartDataOptions } from "./helpers";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";
import { formatNumberThousandSeparated } from "../../../utils/helpers";

HCBellcurve(Highcharts);

const JobCompare = ({ modalData, onClose }) => {
  const { row, value, currency } = modalData;

  const title = "Compensation positioning";
  const avgMedianCompensation = row["Median Market rate"];
  const job = row["Job Title"];
  const avgMinMarketCompensation = row["Market rate (p25%)"];
  const avgMaxMarketCompensation = row["Market rate (p75%)"];

  const subText = (
    <p
      style={{
        color: "#6B7280",
        fontSize: "0.9rem",
        fontStyle: "normal",
        fontWeight: 400,
        paddingLeft: "1.5rem",
        paddingRight: "1.5rem",
        maxWidth: window.innerWidth < DEVICE_SIZES_PX.MOBILE ? "100vw" : "80vw",
      }}
    >
      Typical compensation ranges from{" "}
      {formatNumberThousandSeparated(avgMinMarketCompensation, currency)} to{" "}
      {formatNumberThousandSeparated(avgMaxMarketCompensation, currency)} for{" "}
      <span style={{ fontWeight: 600 }}>{job}</span> job
    </p>
  );

  const chartDataOptions = getChartDataOptions({
    value,
    currency,
    avgMedianCompensation,
  });

  console.log({ modalData })

  return (
    <Modal
      position="center"
      onClose={onClose}
      modalDialogStyle={{
        width: window.innerWidth < DEVICE_SIZES_PX.MOBILE ? "100vw" : "80vw",
        height: "550px",
      }}
      modalContentStyle={{
        position: "fixed",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        maxWidth: "100%",
      }}
    >
      <Dialog
        title={title}
        onClose={onClose}
        dialogContainerStyle={{
          backgroundColor: "white",
          width: window.innerWidth < DEVICE_SIZES_PX.MOBILE ? "100vw" : "80vw",
          height: "550px",
          borderRadius: "0.4rem",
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
