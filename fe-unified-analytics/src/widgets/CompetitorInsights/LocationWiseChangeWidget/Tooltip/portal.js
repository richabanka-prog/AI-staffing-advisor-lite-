import { useEffect, useState, useRef } from "react";
import ReactDOM from "react-dom";

const generateTooltipId = (chartId) => `highcharts-custom-tooltip-${chartId}`;


export const TooltipPortal = ({ chart, children }) => {
  const isInit = useRef(false);
  const [context, setContext] = useState(
    null
  );


  useEffect(() => {
    if (chart?.options) {
      const formatter = function () {
        // Ensures that tooltip DOM container is rendered before React portal is created.
        if (!isInit.current) {
          isInit.current = true;

          // TODO: Is there a better way to create tooltip DOM container?
          setTimeout(() => {
            console.log("refreshing tooltip", this.point, this.points)
            chart.tooltip.refresh.apply(chart.tooltip, [
              this.points ? this.points.map(({ point }) => point) : this.point
            ]);
            chart.tooltip.hide(0);
          }, 1000);
        }

        setContext(this);

        return `<div id="${generateTooltipId(chart.index)}"></div>`;
      };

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
  }, [chart]);

  // useEffect(() => {
  //   console.log("in portal", isInit)
  //   if (chart) {
  //     const formatter = function () {
  //       console.log("in formatter")
  //       if (this.points && this.points[0]) {
  //         if (!isInit.current) {
  //           isInit.current = true;
  //           console.log("refreshing tooltip", this.points[0].point)
  //           chart.tooltip.refresh([this.points[0].point]);
  //         }
  //         console.log("setting context", this.points[0])
  //         setContext(this.points[0]);
  //         console.log("In formatter chart index", chart.index)
  //         return `<div id="${generateTooltipId(chart.index)}"></div>`;
  //       }

  //     };
  //     console.log("chart", chart)
  //     // if (!!chart?.options?.tooltip) {
  //     console.log("updating tooltip in chart")
  //     chart.update({
  //       tooltip: {
  //         formatter,
  //         useHTML: true,
  //         // style: {
  //         //   "vertical-align": "top",
  //         //   top: "0px",
  //         //   height: "40px"
  //         // }
  //       }
  //     });
  //     // }
  //   }
  // }, [chart]);

  useEffect(() => {
    console.log("context", context)
    if (context) {
      const tooltip = context.series.chart.tooltip;
      const textEl = tooltip?.label?.text?.element;
      console.log("textEl", textEl)
      if (!textEl || !textEl.offsetHeight || !textEl.offsetWidth) return

      console.log("updating tooltip", textEl.offsetHeight, textEl.offsetWidth)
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

  console.log("node context", node, context, chart)

  return (node && context)
    ? ReactDOM.createPortal(children(context), node)
    : null;
};

export default TooltipPortal;
