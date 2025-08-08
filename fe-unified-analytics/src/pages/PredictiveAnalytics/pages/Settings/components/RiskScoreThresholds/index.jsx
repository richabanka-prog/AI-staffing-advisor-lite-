import React, { useState, useRef, useEffect } from "react";
import {
  RiskScoreCard,
  RiskScoreHeader,
  RiskScoreTitle,
  RiskScoreDescription,
  CollapseButton,
  RiskScoreRow,
  RiskLabel,
  RangeInputs,
  RangeInput,
  RangeSlider,
  SliderTrack,
  SliderRange,
  SliderHandle
} from "./styles";

const RiskScoreThresholds = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [riskRanges, setRiskRanges] = useState([
    { id: 1, label: "Very low risk", color: "#d4edda", from: 0, to: 0.2 },
    { id: 2, label: "Low risk", color: "#d4edda", from: 0.2, to: 0.4 },
    { id: 3, label: "Medium risk", color: "#ffeaa7", from: 0.4, to: 0.6 },
    { id: 4, label: "High risk", color: "#f8d7da", from: 0.6, to: 0.8 },
    { id: 5, label: "Very high risk", color: "#f8d7da", from: 0.8, to: 1.0 }
  ]);

  const [dragging, setDragging] = useState({ isDragging: false, handle: null, rangeId: null });
  const sliderRefs = useRef({});

  const handleRangeChange = (id, field, value) => {
    const numValue = parseFloat(value);
    if (isNaN(numValue)) return;

    setRiskRanges(prev =>
      prev.map(range =>
        range.id === id
          ? { ...range, [field]: numValue }
          : range
      )
    );
  };

  const getSliderValue = (clientX, sliderElement) => {
    const rect = sliderElement.getBoundingClientRect();
    const percentage = (clientX - rect.left) / rect.width;
    return Math.max(0, Math.min(1, percentage));
  };

  const handleMouseDown = (e, rangeId, handle) => {
    e.preventDefault();
    setDragging({ isDragging: true, handle, rangeId });
  };

  const handleMouseMove = (e) => {
    if (!dragging.isDragging) return;

    const sliderElement = sliderRefs.current[dragging.rangeId];
    if (!sliderElement) return;

    const value = getSliderValue(e.clientX, sliderElement);

    setRiskRanges(prev =>
      prev.map(range => {
        if (range.id === dragging.rangeId) {
          if (dragging.handle === 'start') {
            return { ...range, from: Math.min(value, range.to - 0.1) };
          } else {
            return { ...range, to: Math.max(value, range.from + 0.1) };
          }
        }
        return range;
      })
    );
  };

  const handleMouseUp = () => {
    setDragging({ isDragging: false, handle: null, rangeId: null });
  };

  useEffect(() => {
    if (dragging.isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [dragging]);

  if (isCollapsed) {
    return (
      <RiskScoreCard>
        <RiskScoreHeader>
          <RiskScoreTitle>
            <span role="img" aria-label="warning">⚠️</span>
            Risk score thresholds
          </RiskScoreTitle>
          <CollapseButton onClick={() => setIsCollapsed(false)}>
            ▼
          </CollapseButton>
        </RiskScoreHeader>
      </RiskScoreCard>
    );
  }

  return (
    <RiskScoreCard>
      <RiskScoreHeader>
        <RiskScoreTitle>
          <span role="img" aria-label="warning">⚠️</span>
          Risk score thresholds
        </RiskScoreTitle>
        <CollapseButton onClick={() => setIsCollapsed(true)}>
          ▲
        </CollapseButton>
      </RiskScoreHeader>

      <RiskScoreDescription>
        Configure the value ranges for each risk score band (0.0 - 1.0 scale)
      </RiskScoreDescription>

      {riskRanges.map((range, index) => (
        <RiskScoreRow key={range.id}>
          <RiskLabel style={{ backgroundColor: range.color }}>
            {range.label}
          </RiskLabel>

          <RangeInputs>
            <RangeInput
              type="number"
              step="0.1"
              min="0"
              max="1"
              value={range.from}
              onChange={(e) => handleRangeChange(range.id, 'from', e.target.value)}
            />
            <span>to</span>
            <RangeInput
              type="number"
              step="0.1"
              min="0"
              max="1"
              value={range.to}
              onChange={(e) => handleRangeChange(range.id, 'to', e.target.value)}
            />
          </RangeInputs>

          <RangeSlider>
            <SliderTrack
              ref={el => sliderRefs.current[range.id] = el}
            >
              <SliderRange
                style={{
                  left: `${range.from * 100}%`,
                  width: `${(range.to - range.from) * 100}%`
                }}
              />
              <SliderHandle
                style={{ left: `${range.from * 100}%` }}
                onMouseDown={(e) => handleMouseDown(e, range.id, 'start')}
              />
              <SliderHandle
                style={{ left: `${range.to * 100}%` }}
                onMouseDown={(e) => handleMouseDown(e, range.id, 'end')}
              />
            </SliderTrack>
          </RangeSlider>
        </RiskScoreRow>
      ))}
    </RiskScoreCard>
  );
};

export default RiskScoreThresholds; 