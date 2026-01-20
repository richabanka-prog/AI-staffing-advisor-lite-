import React, { useState, useRef, useEffect } from "react";
import {
  ThresholdContainer,
  Row,
  Label,
  RangeInputs,
  RangeInput,
  RangeSlider,
  SliderTrack,
  SliderRange,
  SliderHandle,
  ErrorBanner
} from "./styles";
import Icon from "../../../../../../components/common/Icon";
import { validateRange } from "./helpers";

const Thresholds = ({
  scale,
  value,
  onChange,
  onError
}) => {
  const [ranges, setRanges] = useState([]);
  const [errorMessage, setErrorMessage] = useState(null)
  const [dragging, setDragging] = useState({ isDragging: false, handle: null, rangeId: null });
  const sliderRefs = useRef({});

  const handleRangeChange = (id, field, value) => {
    const numValue = value === "" ? "" : parseFloat(value);
    if (isNaN(numValue)) return;

    const newVal = ranges.map(range =>
      range.id === id
        ? { ...range, [field]: numValue }
        : range
    )

    onChange(newVal?.reduce((acc, item) => ({ ...acc, [item.label]: { min: item.min, max: item.max } }), {}))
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

    const value = parseFloat(getSliderValue(e.clientX, sliderElement)?.toFixed(1));

    const newVal = ranges.map(range => {
      if (range.id === dragging.rangeId) {
        if (dragging.handle === 'start') {
          return { ...range, min: Math.min(value, range.max - 0.1) };
        } else {
          return { ...range, max: Math.max(value, range.min + 0.1) };
        }
      }
      return range;
    })
    onChange(newVal?.reduce((acc, item) => ({ ...acc, [item.label]: { min: item.min, max: item.max } }), {}))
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

  useEffect(() => {
    if (!value) {
      setRanges(rr => {
        if (!rr.length) {
          const riskMap = Object.values(scale).reverse()
          return riskMap.map((risk, index) => ({
            ...risk,
            id: risk.label,
            min: index === 0 ? 0 : parseFloat((index * 0.2)?.toFixed(1)),
            max: index === 0 ? 0.2 : parseFloat(((index + 1) * 0.2)?.toFixed(1))
          }))
        }
        onChange(rr?.reduce((acc, item) => ({ ...acc, [item.label]: { min: item.min, max: item.max } }), {}))
        setErrorMessage(null)
        return rr
      })
    } else {
      const riskMap = Object.values(scale).reverse()
      const newRange = riskMap.map((risk, index) => ({
        ...risk,
        id: risk.label,
        min: value?.[risk.label]?.min,
        max: value?.[risk.label]?.max
      }))
      setRanges(newRange)
    }
  }, [setRanges, scale, value]);

  useEffect(() => {
    if (errorMessage) {
      onError(true)
    } else {
      onError(false)
    }
  }, [errorMessage])

  useEffect(() => {
    setErrorMessage(validateRange(ranges))
  }, [ranges, setErrorMessage])

  return (
    <ThresholdContainer>
      {
        errorMessage && (
          <ErrorBanner>
            <Icon name="warning-filled-red" />
            {errorMessage?.message}
          </ErrorBanner>
        )
      }
      {
        ranges?.map((range, index) => (
          <Row key={range.id}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <Label style={{ backgroundColor: range.bgColor, color: range.color }}>
                {range.label}
              </Label>

              <RangeInputs>
                <RangeInput
                  type="number"
                  step="0.1"
                  min="0"
                  max="1"
                  value={range.min}
                  error={errorMessage?.id === range?.id && errorMessage?.field == "min"}
                  onChange={(e) => handleRangeChange(range.id, 'min', e.target.value)}
                />
                <span>to</span>
                <RangeInput
                  type="number"
                  step="0.1"
                  min="0"
                  max="1"
                  value={range.max}
                  error={errorMessage?.id === range?.id && errorMessage?.field == "max"}
                  onChange={(e) => handleRangeChange(range.id, 'max', e.target.value)}
                />
              </RangeInputs>
            </div>
            <RangeSlider>
              <SliderTrack
                ref={el => sliderRefs.current[range.id] = el}
              >
                <SliderRange
                  style={{
                    left: `${Math.max(0, range.min) * 100}%`,
                    width: `${(Math.min(range.max, 1) - Math.max(0, range.min)) * 100}%`
                  }}
                />
                <SliderHandle
                  style={{ left: `${range?.min <= 1 ? range.min * 100 : 100}%` }}
                  onMouseDown={(e) => handleMouseDown(e, range.id, 'start')}
                />
                <SliderHandle
                  style={{ left: `${Math.min(range.max, 1) * 100}%` }}
                  onMouseDown={(e) => handleMouseDown(e, range.id, 'end')}
                />
              </SliderTrack>
            </RangeSlider>
          </Row>
        ))}
    </ThresholdContainer>
  );
};

export default Thresholds; 