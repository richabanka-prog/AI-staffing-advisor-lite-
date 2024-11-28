import React from "react";
import {
  InsightContentContainer,
  InsightContentTitle,
  InsightSidebarContainer,
  InsightSidebarContent,
  InsightSidebarContentHeader,
  InsightSidebarHeader,
  InsightSidebarHeaderTitle,
  TextBold,
} from "./styles";
import Icon from "../common/Icon";
import InsightContentCard from "./InsightContentCard";

const data = [
  {
    title: "Overall Performance",
    content: [
      {
        id: 1,
        question: "How your CPA has changed compared to last month?",
        answer:
          "Your overall CPA has increased by 7.2% compared to last month, primarily driven by a 10% drop in Click-to-Apply (CTA) rate.",
      },
      {
        id: 2,
        question: "How your CPA has changed compared to last month?",
        answer:
          "Your overall CPA has increased by 7.2% compared to last month, primarily driven by a 10% drop in Click-to-Apply (CTA) rate.",
      },
    ],
  },
  {
    title: "Job Post Performance",
    content: [
      {
        id: 3,
        question: "How your CPA has changed compared to last month?",
        answer:
          "Your overall CPA has increased by 7.2% compared to last month, primarily driven by a 10% drop in Click-to-Apply (CTA) rate.",
      },
      {
        id: 4,
        question: "How your CPA has changed compared to last month?",
        answer:
          "Your overall CPA has increased by 7.2% compared to last month, primarily driven by a 10% drop in Click-to-Apply (CTA) rate.",
      },
      {
        id: 5,
        question: "How your CPA has changed compared to last month?",
        answer:
          "Your overall CPA has increased by 7.2% compared to last month, primarily driven by a 10% drop in Click-to-Apply (CTA) rate.",
      },
    ],
  },
  {
    title: "Candidate Performance",
    content: [
      {
        id: 6,
        question: "How your CPA has changed compared to last month?",
        answer:
          "Your overall CPA has increased by 7.2% compared to last month, primarily driven by a 10% drop in Click-to-Apply (CTA) rate.",
      },
      {
        id: 7,
        question: "How your CPA has changed compared to last month?",
        answer:
          "Your overall CPA has increased by 7.2% compared to last month, primarily driven by a 10% drop in Click-to-Apply (CTA) rate.",
      },
    ],
  },
];

const InsightSidebar = ({ onClose }) => {
  return (
    <InsightSidebarContainer>
      <InsightSidebarHeader>
        <InsightSidebarHeaderTitle>
          <Icon name="ai-large" className="insights-icon" />
          Insights
        </InsightSidebarHeaderTitle>
        <Icon
          name="close"
          className="close-icon"
          height={16}
          width={16}
          onClick={onClose}
        />
      </InsightSidebarHeader>
      <InsightSidebarContent>
        <InsightSidebarContentHeader>
          Here are the <TextBold>Insights</TextBold> to improve your overall
          performance.
        </InsightSidebarContentHeader>
        {data.map((item) => {
          return (
            <InsightContentContainer>
              <InsightContentTitle>
                {item.title}
                <span className="vertical-line"></span>
              </InsightContentTitle>
              {item.content.map((content) => (
                <InsightContentCard
                  key={content.id}
                  question={content.question}
                  answer={content.answer}
                />
              ))}
            </InsightContentContainer>
          );
        })}
      </InsightSidebarContent>
    </InsightSidebarContainer>
  );
};

export default InsightSidebar;
