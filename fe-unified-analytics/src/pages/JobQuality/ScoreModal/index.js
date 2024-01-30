import React, { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import {
  ScoreModalContainer,
  TextContainer,
  Title,
  Text,
  TextLine,
  Bullet,
  Header,
  ContentContainer,
  ScoreText,
  Button
} from './styles';
import Checked from "../../../assets/icons/checked-green.svg"
import Stage11 from "../assets/stage1.1.svg"
import Stage12 from "../assets/stage1.2.svg"
import Stage13 from "../assets/stage1.3.svg"
import Stage21 from "../assets/stage2.1.svg"
import Stage22 from "../assets/stage2.2.svg"
import Stage23 from "../assets/stage2.3.svg"
import Stage31 from "../assets/stage3.1.svg"
import Stage32 from "../assets/stage3.2.svg"
import Stage33 from "../assets/stage3.3.svg"

import Modal from "../../../components/common/Modal";
import Loader from '../../../components/common/Loader';

import { useFetchJobScore } from '../../../api/jobs';
import { LOOKER_FILTER_KEYS } from '../../../constants/AppConstants';
import { JOBS_BREAKDOWN_JOB_ID_KEY } from '../constants';
import ScoreProgressBar from '../ScoreProgressBar';
import Icon from '../../../components/common/Icon';
import Fade from './Fade';

const sampledata = {
  "originalJobOverallScore": 0.52,
  "originalJobScores": [
    {
      "name": "Job Title",
      "score": "high",
      "explanation": "The job title 'Part-Time Delivery' is precise and aligns closely with the job description content. It accurately reflects the role and is not spammy."
    },
    {
      "name": "Location",
      "score": "high",
      "explanation": "The job location 'Inglewood, CA, US' is specified and provides specific information about where the job is located."
    },
    {
      "name": "Format and Readability",
      "score": "medium",
      "explanation": "The job description is well-formatted with clear line breaks. However, it is not in HTML format and could be more logically structured with distinct sections."
    },
    {
      "name": "Roles and Responsibilities",
      "score": "low",
      "explanation": "The job description does not have a dedicated 'Roles and Responsibilities' section. The responsibilities are mentioned in a scattered manner throughout the description, making it difficult for candidates to understand the specific duties and tasks associated with the role."
    },
    {
      "name": "Qualifications",
      "score": "medium",
      "explanation": "The job description mentions some qualifications such as a valid driver's license, Social Security Number, and age requirements. However, it lacks specific details about required skills, educational backgrounds, and necessary experience."
    },
    {
      "name": "Company Information",
      "score": "low",
      "explanation": "The job description does not provide any information about the company, such as its reason for hiring, reporting structure, company culture, or growth opportunities."
    },
    {
      "name": "Salary",
      "score": "low",
      "explanation": "The job description does not mention anything about salary or compensation."
    },
    {
      "name": "Benefits",
      "score": "low",
      "explanation": "The job description does not mention any benefits provided by the company."
    },
    {
      "name": "Equal Opportunity Statements",
      "score": "high",
      "explanation": "The job description does not explicitly mention any equal opportunity statements, but it also does not contain any language that is discriminatory or exclusionary."
    },
    {
      "name": "SEO Friendly",
      "score": "medium",
      "explanation": "The job description does not appear to be optimized for SEO. It lacks specific keywords and skills that job seekers might use when searching for a similar role."
    },
    {
      "name": "Work Flexibility",
      "score": "medium",
      "explanation": "The job description does not provide detailed information about work flexibility, such as varying shift timings or specific work environments. However, as a part-time delivery role, some level of flexibility can be assumed."
    }
  ],
  "optimizedJobOverallScore": 0.81,
  "optimizedJobScores": [
    {
      "name": "Job Title",
      "score": "high",
      "explanation": "The job title 'Part-Time Delivery' remains precise and aligns closely with the job description content. It accurately reflects the role and is not spammy."
    },
    {
      "name": "Location",
      "score": "high",
      "explanation": "The job location 'Inglewood, CA, US' is still specified and provides specific information about where the job is located."
    },
    {
      "name": "Format and Readability",
      "score": "high",
      "explanation": "The optimized JD is well-formatted in HTML format with clear line breaks. It is logically structured with distinct sections, making it easier to read and understand."
    },
    {
      "name": "Roles and Responsibilities",
      "score": "high",
      "explanation": "The optimized JD now has a dedicated 'Roles and Responsibilities' section that clearly outlines the job duties and tasks associated with the role. The responsibilities are presented in a clear and concise manner, making it easier for candidates to understand what is expected of them."
    },
    {
      "name": "Qualifications",
      "score": "high",
      "explanation": "The optimized JD now provides specific details about required qualifications, including a valid driver's license, Social Security Number, age requirements, and vehicle requirements. This clarity enhances the score."
    },
    {
      "name": "Company Information",
      "score": "medium",
      "explanation": "The optimized JD includes some information about the company, such as its name (Uber Eats) and a brief description of its commitment to providing a seamless delivery experience. However, it could provide more details about the company's reason for hiring, reporting structure, company culture, and growth opportunities."
    },
    {
      "name": "Salary",
      "score": "low",
      "explanation": "The optimized JD still does not mention anything about salary or compensation."
    },
    {
      "name": "Benefits",
      "score": "medium",
      "explanation": "The optimized JD mentions some benefits, such as a flexible schedule, opportunity to earn extra income, access to 24/7 support, and health and safety measures. However, it could provide more comprehensive information about the benefits provided by the company."
    },
    {
      "name": "Equal Opportunity Statements",
      "score": "high",
      "explanation": "The optimized JD still does not explicitly mention any equal opportunity statements, but it also does not contain any language that is discriminatory or exclusionary."
    },
    {
      "name": "SEO Friendly",
      "score": "medium",
      "explanation": "The optimized JD still lacks specific keywords and skills that job seekers might use when searching for a similar role. However, it is now more focused and concise, which could improve its SEO optimization."
    },
    {
      "name": "Work Flexibility",
      "score": "medium",
      "explanation": "The optimized JD still does not provide detailed information about work flexibility, such as varying shift timings or specific work environments. However, as a part-time delivery role, some level of flexibility can still be assumed."
    }
  ],
  "optimizedJobDescription": "<p><strong>Job Title: Part-Time Delivery</strong></p><p><strong>Location: Inglewood, CA, US</strong></p><p><strong>Company: Uber Eats</strong></p><p><strong>Why Uber?</strong></p><p>Deliver with Uber. Signup today, start earning tomorrow. Easily track your earnings and cash out up to 5X per day with Uber's Instant Pay.</p><p>Work on your schedule. Take days or hours off whenever you need to. Deliver as much or as little as you want.</p><p>Make more money. You'll earn money by bringing people the food they love from local restaurants.</p><p>Choose your wheels. Use your car, scooter, or bike to make deliveries.*</p><p><strong>Roles and Responsibilities:</strong></p><ul><li>Deliver food from local restaurants to customers</li><li>Ensure timely and accurate delivery of orders</li><li>Provide excellent customer service</li><li>Adhere to all safety and health regulations</li></ul><p><strong>Qualifications:</strong></p><ul><li>Valid driver's license for car and scooter delivery</li><li>Social Security Number for background check</li><li>State-issued ID for car, scooter, and bike delivery</li><li>At least 19 years old for car and scooter delivery</li><li>At least 18 years old for bike delivery</li><li>At least a 2-door vehicle for car delivery</li></ul><p><strong>Company Information:</strong></p><p>Uber Eats is a leading food delivery platform that connects customers with their favorite local restaurants. We are committed to providing a seamless and convenient delivery experience for both customers and delivery partners.</p><p><strong>Benefits:</strong></p><ul><li>Flexible schedule</li><li>Opportunity to earn extra income</li><li>Access to 24/7 support</li><li>Health and safety measures in place</li></ul><p><strong>Equal Opportunity Statement:</strong></p><p>Uber Eats is an equal opportunity employer. We celebrate diversity and are committed to creating an inclusive environment for all employees and delivery partners.</p><p><strong>Ready to get started? Sign up today and start earning!</strong></p><p><strong>Health and Safety</strong></p><p>Uber has introduced new policies and features to help keep everyone safe. If the Uber Eats customer requests it, please leave deliveries at the door to help reduce contact. Please wash your hands or use hand sanitizer as often as you can. Uber is actively monitoring the coronavirus (COVID-19) situation and is continually working to help keep those who rely on our platform healthy and safe.</p><p><strong>Additional Information:</strong></p><p>No experience necessary. But, if you have previous employment experience in delivery (such as a delivery driver, food service, food delivery, delivery runner, or courier) you may enjoy delivering with Uber Eats! Delivering with Uber is a great way to supplement your part-time or full-time income.</p><p><em>*Vehicles allowed for delivery vary by city.</em></p>",
  "originalJobDescription": "<p><strong>Job Title: Part-Time Delivery</strong></p><p><strong>Location: Inglewood, CA, US</strong></p><p><strong>Company: Uber Eats</strong></p><p><strong>Why Uber?</strong></p><p>Deliver with Uber. Signup today, start earning tomorrow. Easily track your earnings and cash out up to 5X per day with Uber's Instant Pay.</p><p>Work on your schedule. Take days or hours off whenever you need to. Deliver as much or as little as you want.</p><p>Make more money. You'll earn money by bringing people the food they love from local restaurants.</p><p>Choose your wheels. Use your car, scooter, or bike to make deliveries.*</p><p><strong>Roles and Responsibilities:</strong></p><ul><li>Deliver food from local restaurants to customers</li><li>Ensure timely and accurate delivery of orders</li><li>Provide excellent customer service</li><li>Adhere to all safety and health regulations</li></ul><p><strong>Qualifications:</strong></p><ul><li>Valid driver's license for car and scooter delivery</li><li>Social Security Number for background check</li><li>State-issued ID for car, scooter, and bike delivery</li><li>At least 19 years old for car and scooter delivery</li><li>At least 18 years old for bike delivery</li><li>At least a 2-door vehicle for car delivery</li></ul><p><strong>Company Information:</strong></p><p>Uber Eats is a leading food delivery platform that connects customers with their favorite local restaurants. We are committed to providing a seamless and convenient delivery experience for both customers and delivery partners.</p><p><strong>Benefits:</strong></p><ul><li>Flexible schedule</li><li>Opportunity to earn extra income</li><li>Access to 24/7 support</li><li>Health and safety measures in place</li></ul><p><strong>Equal Opportunity Statement:</strong></p><p>Uber Eats is an equal opportunity employer. We celebrate diversity and are committed to creating an inclusive environment for all employees and delivery partners.</p><p><strong>Ready to get started? Sign up today and start earning!</strong></p><p><strong>Health and Safety</strong></p><p>Uber has introduced new policies and features to help keep everyone safe. If the Uber Eats customer requests it, please leave deliveries at the door to help reduce contact. Please wash your hands or use hand sanitizer as often as you can. Uber is actively monitoring the coronavirus (COVID-19) situation and is continually working to help keep those who rely on our platform healthy and safe.</p><p><strong>Additional Information:</strong></p><p>No experience necessary. But, if you have previous employment experience in delivery (such as a delivery driver, food service, food delivery, delivery runner, or courier) you may enjoy delivering with Uber Eats! Delivering with Uber is a great way to supplement your part-time or full-time income.</p><p><em>*Vehicles allowed for delivery vary by city.</em></p>"
}

const STAGES = [
  { text: "Reading your job titles", assets: [Stage11, Stage12, Stage13] },
  { text: "Reading your job descriptions", assets: [Stage21, Stage22, Stage23] },
  { text: "Scoring your job descriptions", assets: [Stage31, Stage32, Stage33] }
]

const ScoreModal = ({
  job,
  onExpand,
  onClose
}) => {
  let [searchParams] = useSearchParams();
  const [currentStage, setCurrentStage] = useState(1)
  const [progressValue, setProgressValue] = useState(0)
  const [inProp, toggleInProp] = useState(false)

  const jobScore = sampledata

  // const {
  //   data: { data: jobScore = sampledata } = {},
  //   isLoading: isJobsScoreLoading,
  // } = useFetchJobScore(Object.fromEntries([...searchParams])?.[LOOKER_FILTER_KEYS.CLIENT_ID], job?.[JOBS_BREAKDOWN_JOB_ID_KEY]);

  useEffect(() => {
    let progressInterval = null
    let stageInterval = null
    let inpropInterval = null
    let count = 0
    if (currentStage <= 4) {
      progressInterval = setInterval(() => {
        setProgressValue(val => parseInt(val + 33.3))
      }, 2000)
      stageInterval = setInterval(() => {
        setCurrentStage(stage => stage + 1)
        setProgressValue(0)
      }, 6000);

      inpropInterval = setInterval(() => {
        if (count === 0) {
          toggleInProp(true)
        }
        count++
        if (count === 5) {
          toggleInProp(false)
          count = 0
        }
      }, 1000)
    }

    return () => {
      clearInterval(progressInterval)
      clearInterval(stageInterval)
      clearInterval(inpropInterval)
    }
  }, [currentStage])

  const getAsset = () => {
    const stage = STAGES[currentStage - 1]
    const index = progressValue === 0 ? 0 : progressValue === 33 ? 1 : 2
    return stage.assets[index]
  }

  return (
    <Modal className="ScoreModal" onClose={onClose}>
      <ScoreModalContainer>
        <Header>
          <Icon name="close" width="16" height="16" style={{ cursor: 'pointer' }} onClick={onClose} />
        </Header>
        <ContentContainer>
          {
            currentStage <= 3
              ? <Fade in={inProp} src={getAsset()} />
              : <ScoreText>{`${parseInt(jobScore?.["originalJobOverallScore"] * 100)}%`}</ScoreText>
          }
          <ScoreProgressBar stage={currentStage} value={progressValue} />
          <Title done={currentStage > 3}>{currentStage <= 3 ? "Calculating your score..." : "Score calculated"}</Title>
          <TextContainer>
            {
              STAGES.map((item, index) => (
                <TextLine key={JSON.stringify(item)}>
                  {
                    (currentStage > index + 1)
                      ? <img src={Checked} alt="checked" />
                      : <Bullet />
                  }
                  <Text done={currentStage > index + 1}>{item.text}</Text>
                </TextLine>
              ))
            }
          </TextContainer>
          {
            currentStage > 3 && (
              <Button onClick={() => onExpand(job)}>
                Expand job details
              </Button>
            )
          }
        </ContentContainer>
      </ScoreModalContainer>
    </Modal>
  );
}

export default ScoreModal;
