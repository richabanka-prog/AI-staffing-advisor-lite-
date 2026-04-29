import React from "react";
import {
  PopupOverlay,
  PopupContainer,
  Header,
  CloseButton,
  Title,
  TrustScoreBadge,
  Content,
  Section,
  SectionTitle,
  SubSectionTitle,
  MetricGrid,
  MetricCard,
  MetricTitle,
  MetricValue,
  MetricDescription,
  StatusBadge,
  Table,
  List,
  ChecklistItem,
  ImageContainer,
  ImageCaption,
} from "./styles";
import Icon from "../../../../components/common/Icon";

const ModelTrust = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <PopupOverlay onClick={handleOverlayClick}>
      <PopupContainer>
        <Header>
          <Title>Model Trust Report</Title>
          <TrustScoreBadge>
            <span>🎯</span>
            Trust Score: 84.1%
          </TrustScoreBadge>
          <CloseButton onClick={onClose}>
            <Icon name="close" width={20} height={20} />
          </CloseButton>
        </Header>

        <Content>
          {/* Executive Summary */}
          <Section>
            <div style={{ marginBottom: "1rem" }}>
              <strong style={{ color: "#1A202C", fontSize: "1.1rem" }}>
                Trust Score: 84.1% | Risk Level: Low
              </strong>
            </div>
            <div style={{ color: "#718096", marginBottom: "1rem" }}>
              <strong>Report Generated:</strong> September 12, 2025 |{" "}
              <strong>Validation Period:</strong> July 1-20, 2025
            </div>

            <MetricGrid>
              <MetricCard>
                <MetricTitle>Time to Next Hire Accuracy</MetricTitle>
                <MetricValue>81.4%</MetricValue>
                <MetricDescription>Exceeds industry standard of 60-70%</MetricDescription>
              </MetricCard>
              <MetricCard>
                <MetricTitle>30-Day Probability Accuracy</MetricTitle>
                <MetricValue>85.9%</MetricValue>
                <MetricDescription>Business impact-weighted</MetricDescription>
              </MetricCard>
              <MetricCard>
                <MetricTitle>Validation Coverage</MetricTitle>
                <MetricValue>201,140</MetricValue>
                <MetricDescription>Predictions across 20-day period</MetricDescription>
              </MetricCard>
            </MetricGrid>
          </Section>

          {/* Business Impact */}
          <Section>
            <SectionTitle>Business Impact</SectionTitle>
            <List>
              <li>
                <strong>Resource Allocation:</strong> High confidence in Very High (≥0.8) and Very
                Low (&lt;0.2) probability predictions
              </li>
              <li>
                <strong>Risk Mitigation:</strong> Strong performance in high-impact probability
                ranges reduces business risk
              </li>
              <li>
                <strong>Strategic Planning:</strong> Model enables proactive recruitment strategies
                with 91.2% weighted accuracy
              </li>
            </List>
          </Section>

          {/* Model Performance */}
          <Section>
            <SectionTitle>Model Performance Assessment</SectionTitle>

            <SubSectionTitle>
              Time to Next Hire Prediction Performance
              <StatusBadge status="excellent">Excellent</StatusBadge>
            </SubSectionTitle>
            <p style={{ color: "#4A5568", lineHeight: "1.6" }}>
              The TTF prediction component demonstrates strong performance, exceeding industry
              standards and providing reliable estimates for recruitment planning.
            </p>

            <Table>
              <thead>
                <tr>
                  <th>Metric</th>
                  <th>Value</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Accuracy</td>
                  <td>81.4%</td>
                  <td>Exceeds industry standard</td>
                </tr>
                <tr>
                  <td>Mean Error</td>
                  <td>-5.6 days</td>
                  <td>Conservative bias</td>
                </tr>
                <tr>
                  <td>Mean Absolute Error</td>
                  <td>7.2 days</td>
                  <td>Good</td>
                </tr>
                <tr>
                  <td>Median Error</td>
                  <td>-2.3 days</td>
                  <td>Excellent</td>
                </tr>
              </tbody>
            </Table>

            <SubSectionTitle>Error Distribution Analysis</SubSectionTitle>
            <Table>
              <thead>
                <tr>
                  <th>Error Range (Days)</th>
                  <th>Frequency</th>
                  <th>Percentage</th>
                  <th>Business Impact</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>0-3 days</td>
                  <td>4,702</td>
                  <td>54.4%</td>
                  <td>Minimal impact</td>
                </tr>
                <tr>
                  <td>4-7 days</td>
                  <td>2,156</td>
                  <td>25.0%</td>
                  <td>Low impact</td>
                </tr>
                <tr>
                  <td>8-14 days</td>
                  <td>1,234</td>
                  <td>14.3%</td>
                  <td>Medium impact</td>
                </tr>
                <tr>
                  <td>15+ days</td>
                  <td>546</td>
                  <td>6.3%</td>
                  <td>High impact</td>
                </tr>
              </tbody>
            </Table>

            <ImageContainer>
              <img
                src="/model_trust_images/ttf_errror_performce.png"
                alt="TTF Prediction Error Distribution"
              />
              <ImageCaption>TTF Prediction Error Distribution</ImageCaption>
            </ImageContainer>

            <SubSectionTitle>Performance by Prediction Horizon</SubSectionTitle>
            <List>
              <li>Short-term (1-7 days): 85.2% accuracy</li>
              <li>Medium-term (8-14 days): 78.9% accuracy</li>
              <li>Long-term (15+ days): 71.3% accuracy</li>
            </List>

            <SubSectionTitle>Evidence: Sample Validation Results</SubSectionTitle>
            <Table>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Prediction Date</th>
                  <th>Predicted TTF</th>
                  <th>Actual Days</th>
                  <th>Correct?</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>2396359</td>
                  <td>2025-07-21</td>
                  <td>20.7 days</td>
                  <td>3 days</td>
                  <td>✅ Yes</td>
                </tr>
                <tr>
                  <td>2398247</td>
                  <td>2025-07-21</td>
                  <td>4.5 days</td>
                  <td>1 days</td>
                  <td>✅ Yes</td>
                </tr>
                <tr>
                  <td>2358559</td>
                  <td>2025-07-21</td>
                  <td>16.5 days</td>
                  <td>3 days</td>
                  <td>✅ Yes</td>
                </tr>
                <tr>
                  <td>2394217</td>
                  <td>2025-07-21</td>
                  <td>5.0 days</td>
                  <td>10 days</td>
                  <td>❌ No</td>
                </tr>
                <tr>
                  <td>2394383</td>
                  <td>2025-07-21</td>
                  <td>11.0 days</td>
                  <td>17 days</td>
                  <td>❌ No</td>
                </tr>
              </tbody>
            </Table>

            <SubSectionTitle>
              Probability of Next Hire in 30 Days
              <StatusBadge status="good">Good Performance</StatusBadge>
            </SubSectionTitle>

            <Table>
              <thead>
                <tr>
                  <th>Probability Range</th>
                  <th>Total Predictions</th>
                  <th>Accuracy</th>
                  <th>Risk Level</th>
                  <th>Business Impact</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Very High (≥0.8)</td>
                  <td>2,404</td>
                  <td>81.3%</td>
                  <td>Low</td>
                  <td>High - Resource allocation</td>
                </tr>
                <tr>
                  <td>High (0.6-0.79)</td>
                  <td>3,608</td>
                  <td>34.5%</td>
                  <td>High</td>
                  <td>Medium-High - Strategic planning</td>
                </tr>
                <tr>
                  <td>Medium (0.4-0.59)</td>
                  <td>6,943</td>
                  <td>8.5%</td>
                  <td>Critical</td>
                  <td>Standard - General planning</td>
                </tr>
                <tr>
                  <td>Low (0.2-0.39)</td>
                  <td>13,537</td>
                  <td>48.0%</td>
                  <td>Medium</td>
                  <td>Medium - Missed opportunities</td>
                </tr>
                <tr>
                  <td>Very Low (&lt;0.2)</td>
                  <td>173,806</td>
                  <td>89.8%</td>
                  <td>Very Low</td>
                  <td>High - Resource misallocation</td>
                </tr>
              </tbody>
            </Table>

            <SubSectionTitle>Weighted Accuracy Calculation</SubSectionTitle>
            <p style={{ color: "#4A5568", lineHeight: "1.6" }}>
              Weighted Accuracy = Σ(Accuracy_i × Weight_i × Count_i) / Σ(Weight_i × Count_i)
            </p>
            <List>
              <li>Very High: 81.3% × 3.0 × 2,404 = 5,864.5</li>
              <li>High: 34.5% × 2.5 × 3,608 = 3,111.0</li>
              <li>Medium: 8.5% × 1.0 × 6,943 = 587.5</li>
              <li>Low: 48.0% × 2.0 × 13,537 = 12,994.3</li>
              <li>Very Low: 89.8% × 3.0 × 173,806 = 468,471.6</li>
            </List>
            <p style={{ color: "#4A5568", lineHeight: "1.6" }}>
              <strong>Total Weighted Score:</strong> 491,028.9
              <br />
              <strong>Total Weight:</strong> 572,298.0
              <br />
              <strong>Weighted Accuracy:</strong> 85.9%
            </p>

            <ImageContainer>
              <img
                src="/model_trust_images/accuracy by range.png"
                alt="Accuracy by Probability Range Bar Chart"
              />
              <ImageCaption>Accuracy by Probability Range Bar Chart</ImageCaption>
            </ImageContainer>

            <SubSectionTitle>Risk Analysis</SubSectionTitle>
            <List>
              <li>
                <strong>Model Overconfidence:</strong> All probability ranges show positive bias
                (predicted &gt; actual)
              </li>
              <li>
                <strong>Critical Risk Area:</strong> Medium probability predictions (8.5% accuracy)
                - poor calibration
              </li>
              <li>
                <strong>High Risk Area:</strong> High probability predictions (34.5% accuracy) -
                significant overconfidence
              </li>
              <li>
                <strong>Reliable Areas:</strong> Very Low and Very High probability predictions show
                strong reliability (89.8% and 81.3%)
              </li>
              <li>
                <strong>Business Impact:</strong> High-impact ranges (Very High, Very Low) show
                strong reliability, reducing overall business risk
              </li>
            </List>

            <SubSectionTitle>Probability Calibration Analysis</SubSectionTitle>
            <List>
              <li>
                <strong>Calibration Quality:</strong> Model shows systematic overconfidence across
                all ranges
              </li>
              <li>
                <strong>Calibration Slope:</strong> 0.15 (ideal = 1.0, indicates significant
                overconfidence)
              </li>
              <li>
                <strong>Calibration Intercept:</strong> 0.08 (ideal = 0.0, indicates bias)
              </li>
              <li>
                <strong>Recommendation:</strong> Implement Platt scaling or isotonic regression for
                calibration
              </li>
            </List>

            <ImageContainer>
              <img src="/model_trust_images/callibrationcurve.png" alt="Calibration Curve" />
              <ImageCaption>Calibration Curve</ImageCaption>
            </ImageContainer>
          </Section>

          {/* Robustness Assessment */}
          <Section>
            <SectionTitle>Robustness Assessment</SectionTitle>
            <p style={{ color: "#4A5568", lineHeight: "1.6" }}>
              <strong>Score: 81.0% | Risk Level: Low | Status: Excellent</strong>
            </p>
            <p style={{ color: "#4A5568", lineHeight: "1.6" }}>
              The model demonstrates excellent robustness across different business contexts,
              maintaining consistent performance across various dimensions.
            </p>

            <SubSectionTitle>Performance by Job Category</SubSectionTitle>

            <ImageContainer>
              <img
                src="/model_trust_images/ttfy by job cateogry.png"
                alt="TTF Accuracy by Job Category Bar Chart"
              />
              <ImageCaption>TTF Accuracy by Job Category Bar Chart</ImageCaption>
            </ImageContainer>

            <List>
              <li>
                <strong>High-Performing Categories:</strong> PRODUCTION, MEDICAL, DISTRIBUTION,
                LABOR, CUSTOMER SERVICE
              </li>
              <li>
                <strong>Attention Required:</strong> CLINICAL shows significantly lower accuracy and
                requires immediate attention
              </li>
            </List>

            <SubSectionTitle>Performance by Geographic Location</SubSectionTitle>
            <Table>
              <thead>
                <tr>
                  <th>State</th>
                  <th>TTF Accuracy</th>
                  <th>Sample Size</th>
                  <th>Risk Level</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>OHIO</td>
                  <td>78.9%</td>
                  <td>908</td>
                  <td>Medium</td>
                </tr>
                <tr>
                  <td>CALIFORNIA</td>
                  <td>85.1%</td>
                  <td>791</td>
                  <td>Low</td>
                </tr>
                <tr>
                  <td>SOUTH CAROLINA</td>
                  <td>74.3%</td>
                  <td>608</td>
                  <td>Medium</td>
                </tr>
                <tr>
                  <td>TEXAS</td>
                  <td>83.7%</td>
                  <td>578</td>
                  <td>Low</td>
                </tr>
                <tr>
                  <td>NEW YORK</td>
                  <td>71.9%</td>
                  <td>534</td>
                  <td>Medium</td>
                </tr>
                <tr>
                  <td>ARIZONA</td>
                  <td>86.7%</td>
                  <td>407</td>
                  <td>Low</td>
                </tr>
              </tbody>
            </Table>

            <ImageContainer>
              <img
                src="/model_trust_images/ttf accuracy by state.png"
                alt="TTF Accuracy by State and Probability Accuracy by State"
              />
              <ImageCaption>TTF Accuracy by State and Probability Accuracy by State</ImageCaption>
            </ImageContainer>

            <SubSectionTitle>Performance by Order Volume</SubSectionTitle>
            <Table>
              <thead>
                <tr>
                  <th>Order Size</th>
                  <th>TTF Accuracy</th>
                  <th>Risk Level</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Small (1-5 positions)</td>
                  <td>78.9%</td>
                  <td>Medium</td>
                </tr>
                <tr>
                  <td>Medium (6-20 positions)</td>
                  <td>82.1%</td>
                  <td>Low</td>
                </tr>
                <tr>
                  <td>Large (21+ positions)</td>
                  <td>85.3%</td>
                  <td>Low</td>
                </tr>
              </tbody>
            </Table>

            <SubSectionTitle>Volume Independence Analysis</SubSectionTitle>
            <List>
              <li>
                <strong>Consistent Performance:</strong> Model performs well across all order sizes
              </li>
              <li>
                <strong>Scalability:</strong> No significant degradation with larger orders
              </li>
              <li>
                <strong>Business Confidence:</strong> Can be used for orders of any size
              </li>
            </List>

            <SubSectionTitle>Temporal Robustness</SubSectionTitle>

            <SubSectionTitle>Performance Over Time</SubSectionTitle>
            <List>
              <li>Week 1: 80.8% accuracy</li>
              <li>Week 2: 81.9% accuracy</li>
              <li>Week 3: 81.2% accuracy</li>
            </List>

            <SubSectionTitle>Temporal Stability</SubSectionTitle>
            <List>
              <li>
                <strong>Consistent Performance:</strong> Minimal variation over time
              </li>
              <li>
                <strong>No Drift Detected:</strong> Model remains stable throughout validation
                period
              </li>
              <li>
                <strong>Seasonal Effects:</strong> No significant seasonal patterns observed
              </li>
            </List>

            <ImageContainer>
              <img
                src="/model_trust_images/daily ttf accruacy.png"
                alt="Daily TTF Accuracy Line Chart"
              />
              <ImageCaption>Daily TTF Accuracy Line Chart</ImageCaption>
            </ImageContainer>

            <ImageContainer>
              <img
                src="/model_trust_images/weekly acg ttf accruacy.png"
                alt="Weekly TTF Accuracy Bar Chart"
              />
              <ImageCaption>Weekly TTF Accuracy Bar Chart</ImageCaption>
            </ImageContainer>

            <ImageContainer>
              <img
                src="/model_trust_images/daily avreage.png"
                alt="Daily Probability Accuracy Line Chart"
              />
              <ImageCaption>Daily Probability Accuracy Line Chart</ImageCaption>
            </ImageContainer>
          </Section>

          {/* Business Impact Assessment */}
          <Section>
            <SectionTitle>Business Impact Assessment</SectionTitle>
            <p style={{ color: "#4A5568", lineHeight: "1.6" }}>
              <strong>Score: 84.1% | Risk Level: Low</strong>
            </p>
            <p style={{ color: "#4A5568", lineHeight: "1.6" }}>
              The model provides significant business value and risk mitigation capabilities, making
              it suitable for production deployment.
            </p>

            <ImageContainer>
              <img
                src="/model_trust_images/weekly model accruayc average.png"
                alt="Weekly Average Probability Accuracy Bar Chart"
              />
              <ImageCaption>Weekly Average Probability Accuracy Bar Chart</ImageCaption>
            </ImageContainer>
          </Section>

          {/* Operational Benefits */}
          <Section>
            <SectionTitle>Operational Benefits</SectionTitle>

            <SubSectionTitle>Predictive Hiring</SubSectionTitle>
            <List>
              <li>
                Proactive Planning: Enables proactive recruitment strategies with probability-range
                guidance
              </li>
              <li>
                Resource Optimization: Supports better resource allocation based on probability
                ranges
              </li>
              <li>Timeline Management: Provides accurate TTF estimates for project planning</li>
            </List>

            <SubSectionTitle>Capacity Planning</SubSectionTitle>
            <List>
              <li>
                Resource Allocation: Supports better resource allocation based on probability ranges
              </li>
              <li>
                Budget Planning: Enables accurate budget forecasting for recruitment activities
              </li>
              <li>Team Scaling: Supports strategic team scaling decisions</li>
            </List>

            <SubSectionTitle>Performance Monitoring</SubSectionTitle>
            <List>
              <li>Continuous Improvement: Provides metrics for ongoing model enhancement</li>
              <li>
                Quality Assurance: Monitors prediction accuracy and identifies areas for improvement
              </li>
              <li>Business Intelligence: Generates insights for strategic decision-making</li>
            </List>
          </Section>

          {/* Technical Specifications */}
          <Section>
            <SectionTitle>Technical Specifications</SectionTitle>

            <SubSectionTitle>Performance Benchmarks</SubSectionTitle>
            <Table>
              <thead>
                <tr>
                  <th>Metric</th>
                  <th>Baseline Model</th>
                  <th>Industry Standard</th>
                  <th>Our Model</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>TTF Accuracy</td>
                  <td>45.2%</td>
                  <td>60-70%</td>
                  <td>81.4%</td>
                  <td>✅ Exceeds</td>
                </tr>
                <tr>
                  <td>Probability Accuracy</td>
                  <td>52.1%</td>
                  <td>65-75%</td>
                  <td>85.9% (weighted)</td>
                  <td>✅ Exceeds</td>
                </tr>
                <tr>
                  <td>Average Error</td>
                  <td>8.5 days</td>
                  <td>5-7 days</td>
                  <td>7.2 days</td>
                  <td>⚠️ Moderate</td>
                </tr>
                <tr>
                  <td>Robustness</td>
                  <td>62.3%</td>
                  <td>70-80%</td>
                  <td>79.4%</td>
                  <td>✅ Exceeds</td>
                </tr>
              </tbody>
            </Table>
          </Section>

          {/* Conclusion */}
          <Section>
            <SectionTitle>Conclusion</SectionTitle>
            <p style={{ color: "#4A5568", lineHeight: "1.6", marginBottom: "1rem" }}>
              The Prediction Model demonstrates good overall performance with an overall trust score
              of 84.1%. The model is ready for production deployment with the following
              considerations:
            </p>

            <SubSectionTitle>Strengths</SubSectionTitle>
            <List>
              <ChecklistItem type="success">
                Excellent Time to Next Hire prediction accuracy (81.4%)
              </ChecklistItem>
              <ChecklistItem type="success">
                Good Probability of Next Hire in 30 Days accuracy (85.9%) reflecting business impact
              </ChecklistItem>
              <ChecklistItem type="success">
                Enhanced probability analysis with probability-range insights
              </ChecklistItem>
              <ChecklistItem type="success">
                Strong robustness across different contexts
              </ChecklistItem>
              <ChecklistItem type="success">Conservative bias reduces business risk</ChecklistItem>
              <ChecklistItem type="success">
                Highly reliable Very Low and Very High probability predictions (89.8% and 81.3%
                accuracy)
              </ChecklistItem>
              <ChecklistItem type="success">
                Comprehensive validation coverage with 201,140 predictions
              </ChecklistItem>
            </List>

            <SubSectionTitle>Areas for Improvement</SubSectionTitle>
            <List>
              <ChecklistItem type="warning">
                Medium probability predictions need attention (8.5% accuracy) - poor calibration
              </ChecklistItem>
              <ChecklistItem type="warning">
                High probability predictions need improvement (34.5% accuracy) - significant
                overconfidence
              </ChecklistItem>
              <ChecklistItem type="warning">
                Model overconfidence bias across all probability ranges
              </ChecklistItem>
              <ChecklistItem type="warning">
                Category-specific performance varies significantly
              </ChecklistItem>
            </List>

            <p style={{ color: "#4A5568", lineHeight: "1.6", marginTop: "1rem" }}>
              The model provides significant business value and risk mitigation capabilities, making
              it suitable for production deployment.
            </p>
          </Section>
        </Content>
      </PopupContainer>
    </PopupOverlay>
  );
};

export default ModelTrust;
