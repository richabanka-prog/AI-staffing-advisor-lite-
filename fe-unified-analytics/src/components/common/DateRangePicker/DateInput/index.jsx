import React, { PureComponent } from "react";
import PropTypes from "prop-types";
import classnames from "classnames";
import { format, parse, isValid, isEqual, isWithinInterval, isBefore } from "date-fns";
import Icon from "../../Icon";
class DateInput extends PureComponent {
  constructor(props, context) {
    super(props, context);

    this.state = {
      invalid: false,
      changed: false,
      value: this.formatDate(props),
      isErrorIconHovered: false,
      invalidText: "",
    };
    this.inputRef = React.createRef();
  }

  componentDidUpdate(prevProps) {
    const { value } = prevProps;
    const { toggleDateValidity } = this.props;

    if (!isEqual(value, this.props.value)) {
      const formatted = this.formatDate(this.props);
      const isValueValid = value && isValid(value);
      this.setState({
        value: formatted,
        invalid: !isValueValid,
      });
      toggleDateValidity(isValueValid);
    }
  }

  formatDate({ value, dateDisplayFormat, dateOptions }) {
    if (value && isValid(value)) {
      return format(value, dateDisplayFormat, dateOptions);
    }
    return "";
  }

  update(value, minDate, maxDate, toggleDateValidity) {
    const { invalid, changed } = this.state;

    if (invalid || !changed || !value) {
      return;
    }

    const { onChange, dateDisplayFormat, dateOptions } = this.props;
    const parsed = parse(value, dateDisplayFormat, new Date(), dateOptions);
    if (!isWithinInterval(value, { start: minDate, end: maxDate })) {
      this.setState({
        invalid: true,
        invalidText: isBefore(parsed, minDate)
          ? `Select dates starting from ${format(minDate, dateDisplayFormat, dateOptions)} onward`
          : `Select a date up to ${format(maxDate, dateDisplayFormat, dateOptions)}`,
      });
      toggleDateValidity(false);
    }

    if (isValid(parsed)) {
      this.setState({ changed: false }, () =>
        onChange(parsed, toggleDateValidity, minDate, maxDate)
      );
    } else {
      this.setState({ invalid: true, invalidText: "Invalid date format" });
      toggleDateValidity(false);
    }
  }

  onKeyDown = (minDate, maxDate, toggleDateValidity) => (e) => {
    const { value } = this.state;

    if (e.key === "Enter") {
      this.update(value, minDate, maxDate, toggleDateValidity);
      if (this.inputRef.current) {
        this.inputRef.current.blur();
      }
    }
  };

  onChange = (toggleDateValidity, minDate, maxDate) => (e) => {
    this.setState({ value: e.target.value, changed: true, invalid: false });
    const parsedDate = parse(
      e.target.value,
      this.props.dateDisplayFormat,
      new Date(),
      this.props.dateOptions
    );
    if (!e.target.value) {
      toggleDateValidity(false);
    } else {
      if (
        !isWithinInterval(e.target.value, { start: minDate, end: maxDate }) ||
        !isValid(parsedDate)
      ) {
        toggleDateValidity(false);
      } else {
        toggleDateValidity(true);
      }
    }
  };

  onBlur = (minDate, maxDate, toggleDateValidity) => () => {
    const { value } = this.state;
    this.update(value, minDate, maxDate, toggleDateValidity);
  };

  render() {
    const {
      className,
      readOnly,
      placeholder,
      ariaLabel,
      disabled,
      onFocus,
      minDate,
      maxDate,
      toggleDateValidity,
    } = this.props;
    const { value, invalid, isErrorIconHovered } = this.state;

    return (
      <span className={classnames("rdrDateInput", className)}>
        <input
          ref={this.inputRef}
          readOnly={readOnly}
          disabled={disabled}
          value={value}
          placeholder={placeholder}
          aria-label={ariaLabel}
          onKeyDown={this.onKeyDown(minDate, maxDate, toggleDateValidity)}
          onChange={this.onChange(toggleDateValidity, minDate, maxDate)}
          onBlur={this.onBlur(minDate, maxDate, toggleDateValidity)}
          onFocus={onFocus}
        />
        {invalid && (
          <div
            className="rdrWarningContainer"
            style={{ position: "absolute", right: "10px", top: "6px" }}
          >
            <Icon
              name="error-outline-red"
              height={16}
              width={16}
              onMouseOver={() => {
                this.setState({ isErrorIconHovered: true });
              }}
              onMouseLeave={() => {
                this.setState({ isErrorIconHovered: false });
              }}
            />
            {isErrorIconHovered && (
              <div className="rdrWarningTooltip">
                {this.state.invalidText}
                <div className="rdrWarningTooltipArrow"></div>
              </div>
            )}
          </div>
        )}
      </span>
    );
  }
}

DateInput.propTypes = {
  value: PropTypes.object,
  placeholder: PropTypes.string,
  disabled: PropTypes.bool,
  readOnly: PropTypes.bool,
  dateOptions: PropTypes.object,
  dateDisplayFormat: PropTypes.string,
  ariaLabel: PropTypes.string,
  className: PropTypes.string,
  onFocus: PropTypes.func.isRequired,
  onChange: PropTypes.func.isRequired,
};

DateInput.defaultProps = {
  readOnly: true,
  disabled: false,
  dateDisplayFormat: "MMM D, YYYY",
};

export default DateInput;
