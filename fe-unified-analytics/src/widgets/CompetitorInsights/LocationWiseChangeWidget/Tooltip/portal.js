import { useEffect, useState, useRef } from "react";
import ReactDOM from "react-dom";

const generateTooltipId = (chartId) =>
  `highcharts-custom-tooltip-${chartId}`;


export const TooltipPortal = ({ chart, children }) => {
  const isInit = useRef(false);
  const [context, setContext] = useState(
    null
  );

  console.log("portal render")

  useEffect(() => {
    console.log("in portal", isInit)
    if (chart) {
      const formatter = function () {
        if (this.points && this.points[0]) {
          if (!isInit.current) {
            isInit.current = true;
            console.log("refreshing tooltip", this.points[0].point)
            chart.tooltip.refresh([this.points[0].point]);
          }
          console.log("setting context", this.points[0])
          setContext(this.points[0]);
          console.log("In formatter", chart.index)
          return `<div id="${generateTooltipId(chart.index)}"></div>`;
        }

      };
      console.log("chart", chart)
      if (!!chart?.options?.tooltip) {
        console.log("updating tooltip in chart")
        chart.update({
          tooltip: {
            formatter,
            useHTML: true,
            style: {
              "vertical-align": "top",
              top: "0px",
              height: "40px"
            }
          }
        });
      }
    }
  }, [chart]);

  useEffect(() => {
    console.log("context", context)
    if (context) {
      const tooltip = context.series.chart.tooltip;
      const textEl = tooltip?.label?.text?.element;
      console.log("textEl", textEl)
      if (!textEl || !textEl.offsetHeight || !textEl.offsetWidth) return

      console.log("updating tooltip", textEl.offsetHeight, textEl.offsetWidth)
      console.log("tooltip attrs", tooltip.label.box.attr, tooltip.label.attr, tooltip.label.text.css)
      const height = (textEl.offsetHeight || 50) + 12
      const width = (textEl.offsetWidth || 50) + 16
      tooltip.label.box.attr({
        height,
        width
      });

      tooltip.label.attr({
        minHeight: 120,
        minWidth: 100
      });

      tooltip.label.text.css({
        top: "8px"
      });
    }
  }, [context]);

  const node = chart && document.getElementById(generateTooltipId(chart.index));

  console.log("node context", node, context, chart, children)

  return (node && context)
    ? ReactDOM.createPortal(children(context), node)
    : null;
};

export default TooltipPortal;
