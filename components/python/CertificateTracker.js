import React, { useState, useEffect, useMemo } from "react";
import styled from "styled-components";
import { createPortal } from "react-dom";
import {
  useSelector,
  useDispatch,
  selectColorMode,
  selectSingleCourseDetails,
  selectNumProjectsToComplete,
  selectCourseCertExample,
  setModalAction,
} from "../../store/AppStoreContext";
import PixelButton from "../ui/PixelButton";
import PixelContainer from "../ui/PixelContainer";
import StatusCard from "../ui/StatusCard";

const REVIEW_TAGS = {
  clean_code: "Clean Code",
  creative: "Creative",
  well_documented: "Well Documented",
};

const ModalBackdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: rgba(2, 6, 23, 0.75);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
`;

const CertViewerWrapper = styled.div`
  * {
    margin: 0px;
  }
  .cert-view-popup {
    width: 670px;
    max-width: calc(100vw - 32px);
    height: fit-content;
    background: ${({ theme }) =>
      theme.mode === "dark"
        ? theme.colors.palette.grey["900"]
        : theme.colors.palette.grey["50"]};
    color: ${({ theme }) =>
      theme.mode === "dark"
        ? theme.colors.palette.grey["50"]
        : theme.colors.palette.grey["950"]};
    .popup-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 16px 24px;
      border-bottom: 2px solid
        ${({ theme }) =>
          theme.mode === "dark"
            ? theme.colors.palette.grey["700"]
            : theme.colors.palette.grey["200"]};
      h3 {
        font-family: "PixelGridS", sans-serif;
        font-size: 18px;
        font-weight: 700;
      }
      button {
        all: unset;
        cursor: pointer;
        font-family: "PixelGridS", sans-serif;
        font-size: 18px;
        padding: 4px 8px;
      }
    }
    .inner-popup-container {
      padding: 24px;
      img {
        width: 100%;
        height: auto;
        border-radius: 4px;
        display: block;
      }
    }
  }
`;

function CertViewerModel({ certInfo, onClose }) {
  const certExample = useSelector(
    selectCourseCertExample({ courseName: certInfo?.course })
  );
  const darkTheme = (useSelector(selectColorMode) || "dark") === "dark";

  if (typeof document === "undefined") return null;

  return createPortal(
    <ModalBackdrop onClick={onClose}>
      <CertViewerWrapper onClick={(e) => e.stopPropagation()}>
        <PixelContainer
          borderColor={darkTheme ? "475569" : "CBD5E1"}
          className="cert-view-popup"
        >
          <div className="popup-header">
            <h3>{certInfo?.title}</h3>
            <button type="button" onClick={onClose} aria-label="Close">
              ×
            </button>
          </div>
          <div className="inner-popup-container">
            <img src={certExample} alt="cert image example" />
          </div>
        </PixelContainer>
      </CertViewerWrapper>
    </ModalBackdrop>,
    document.body
  );
}

const CertificateContainer = styled.div`
  padding: 24px;
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? theme.colors.palette.grey["900"]
      : theme.colors.palette.grey["50"]};
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  gap: 24px;
  p {
    margin: 0px;
  }
  .top-text {
    color: ${({ theme }) =>
      theme.mode === "dark"
        ? theme.colors.palette.grey["50"]
        : theme.colors.palette.grey["950"]};
    font-family: "Mulish", sans-serif;
    font-size: 16px;
    font-weight: 500;
  }
  .course-cert-example {
    width: 224px;
    height: 159px;
    object-fit: cover;
    border-radius: 4px;
  }
  .all-projects-tracker {
    padding: 16px;
    border-radius: 4px;
    border: 2px solid
      ${({ theme }) =>
        theme.mode === "dark"
          ? theme.colors.palette.blue["800"]
          : theme.colors.palette.blue["200"]};
    background-color: ${({ theme }) =>
      theme.mode === "dark"
        ? theme.colors.palette.blue["950"]
        : theme.colors.palette.blue["50"]};
    display: flex;
    flex-direction: column;
    gap: 16px;
    .all-projects-title {
      color: #94a3b8;
      color: ${({ theme }) =>
        theme.mode === "dark"
          ? theme.colors.palette.grey["400"]
          : theme.colors.palette.grey["500"]};
      font-family: "Mulish", sans-serif;
      font-size: 12px;
      font-style: normal;
      font-weight: 600;
      line-height: 150%;
      letter-spacing: 1.68px;
      text-transform: uppercase;
    }
    .tracker {
      display: flex;
      flex-direction: column;
      gap: 12px;
      .single-project {
        display: flex;
        align-items: center;
        gap: 12px;
        p {
          color: ${({ theme }) =>
            theme.mode === "dark"
              ? theme.colors.palette.grey["50"]
              : theme.colors.palette.grey["950"]};
          font-family: "Mulish", sans-serif;
          font-size: 16px;
          font-style: normal;
          font-weight: 500;
          line-height: 150%;
        }
      }
    }
  }
  .not-eligible {
    border: 2px solid
      ${({ theme }) =>
        theme.mode === "dark"
          ? theme.colors.palette.red["800"]
          : theme.colors.palette.red["200"]};
    background-color: ${({ theme }) =>
      theme.mode === "dark"
        ? theme.colors.palette.red["950"]
        : theme.colors.palette.red["50"]};
  }
  .eligible {
    border: 2px solid
      ${({ theme }) =>
        theme.mode === "dark"
          ? theme.colors.palette.green["800"]
          : theme.colors.palette.green["200"]};
    background-color: ${({ theme }) =>
      theme.mode === "dark"
        ? theme.colors.palette.green["950"]
        : theme.colors.palette.green["50"]};
  }
  button {
    width: fit-content;
  }
  .certificated-issued {
    display: flex;
    flex-direction: column;
    gap: 16px;
    .marked-tags {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      p {
        padding: 5px 12px;
        border-radius: 100px;
        background-color: ${({ theme }) => theme.colors.background.green.tertiary};
        color: ${({ theme }) => theme.colors.text.accent.green};
        width: fit-content;
        font-size: 12px;
        font-style: normal;
        font-weight: 700;
        line-height: normal;
        letter-spacing: 1.68px;
        text-transform: uppercase;
      }
    }
  }
  .btn-wrapper {
    display: flex;
    align-items: center;
    gap: 12px;
  }
`;

function formatTimestamp(ts) {
  let seconds;
  if (typeof ts === "object" && ts?.seconds) seconds = ts.seconds;
  else if (typeof ts === "number") seconds = ts;
  const date = new Date((seconds || 0) * 1000);
  return `${date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  })}`;
}

export default function CertificateTracker({
  projectStatus,
  setCertificateChecked,
  internalCourseName,
}) {
  const dispatch = useDispatch();
  const [hasToken, setHasToken] = useState(false);
  const colorMode = useSelector(selectColorMode) || "dark";
  const isDark = colorMode === "dark";

  const { catalogName, percentageCompleted, certExample } = useSelector(
    selectSingleCourseDetails({ courseName: internalCourseName })
  );
  const hasStarted = percentageCompleted > 0;
  const numProjectsRequired = useSelector(
    selectNumProjectsToComplete({ courseName: internalCourseName })
  );

  const [certData, setCertData] = useState(null);
  const [viewerInfo, setViewerInfo] = useState(null);
  const [certIssued, setCertIssued] = useState(
    Boolean(projectStatus?.certificateIssued || projectStatus?.certData)
  );

  useEffect(() => {
    if (typeof document !== "undefined" && document.cookie.includes("codedextoken=")) {
      setHasToken(true);
    }
  }, []);

  useEffect(() => {
    if (projectStatus?.certificateIssued || projectStatus?.certData) {
      setCertIssued(true);
      setCertData(projectStatus.certData);
    }
  }, [certData, projectStatus?.certData, projectStatus?.certificateIssued]);

  const certificateRequested = projectStatus?.certificateRequested;
  const needsCorrection =
    projectStatus?.requestDetails?.reviewStatus === "needs-edit";

  const statusIcons = {
    notcomplete: (
      <svg xmlns="http://www.w3.org/2000/svg" width="25" height="24" viewBox="0 0 25 24" fill="none">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M5.5 5H7.5V7H5.5V5ZM9.5 9H7.5V7H9.5V9ZM11.5 11H9.5V9H11.5V11ZM13.5 11H11.5V13H9.5V15H7.5V17H5.5V19H7.5V17H9.5V15H11.5V13H13.5V15H15.5V17H17.5V19H19.5V17H17.5V15H15.5V13H13.5V11ZM15.5 9V11H13.5V9H15.5ZM17.5 7V9H15.5V7H17.5ZM17.5 7V5H19.5V7H17.5Z"
          fill={isDark ? "#FECDD3" : "#9F1239"}
        />
      </svg>
    ),
    complete: (
      <svg xmlns="http://www.w3.org/2000/svg" width="25" height="24" viewBox="0 0 25 24" fill="none">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M18.5 6H20.5V8H18.5V6ZM16.5 10V8H18.5V10H16.5ZM14.5 12V10H16.5V12H14.5ZM12.5 14H14.5V12H12.5V14ZM10.5 16H12.5V14H10.5V16ZM8.5 16V18H10.5V16H8.5ZM6.5 14H8.5V16H6.5V14ZM6.5 14H4.5V12H6.5V14Z"
          fill={isDark ? "#D9F99D" : "#3F6212"}
        />
      </svg>
    ),
  };

  const checkpointState = projectStatus?.checkpointProgress?.postLink
    ? "complete"
    : "notcomplete";
  const finalState = projectStatus?.finalProgress?.postLink
    ? "complete"
    : "notcomplete";
  const completedProjects =
    (checkpointState === "complete" ? 1 : 0) + (finalState === "complete" ? 1 : 0);

  function showCertPopup() {
    dispatch(
      setModalAction({
        type: "requestCertPopup",
        status: "show",
        properties: {},
      })
    );
  }

  const requestedDateText = useMemo(
    () => formatTimestamp(projectStatus?.requestDetails?.requestedOn),
    [projectStatus?.requestDetails?.requestedOn]
  );

  const issuedContent = (
    <div className="certificated-issued">
      <p>
        You received a certificate for this course on{" "}
        <strong>
          {formatTimestamp(projectStatus?.requestDetails?.reviewDetails?.reviewedOn)}
        </strong>
      </p>
      {projectStatus?.requestDetails?.reviewDetails?.reviewTags && (
        <div className="marked-tags">
          {projectStatus.requestDetails.reviewDetails.reviewTags.map((tag) => (
            <p key={tag}>{REVIEW_TAGS[tag] || tag}</p>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <CertificateContainer>
      {certIssued && <StatusCard textContent={issuedContent} type="complete" />}
      {viewerInfo && (
        <CertViewerModel certInfo={viewerInfo} onClose={() => setViewerInfo(null)} />
      )}
      {(!hasToken || !hasStarted) && (
        <>
          <p className="top-text">
            Celebrate your hard work in {catalogName} with a LinkedIn-ready
            certificate of completion. After completing every chapter, request a
            certificate and get your projects reviewed by an expert code mentor.
          </p>
          <img
            src={certExample}
            alt="course cert example"
            className="course-cert-example"
          />
        </>
      )}
      {!certIssued && !certificateRequested && hasToken && hasStarted && (
        <>
          <p className="top-text">
            Finished with this course? Request a certificate to celebrate your
            hard work! To be eligible to request a certificate, make sure you
            submit the following project(s) and have them reviewed by a code
            mentor.
          </p>
          <div
            className={`all-projects-tracker ${
              completedProjects !== 2 ? "not-eligible" : "eligible"
            }`}
          >
            <p className="all-projects-title">requirements</p>
            <div className="tracker">
              {numProjectsRequired > 1 && (
                <div className="single-project">
                  {statusIcons[checkpointState]}{" "}
                  <p>Checkpoint Project submitted</p>
                </div>
              )}
              <div className="single-project">
                {statusIcons[finalState]} <p>Final Project submitted</p>
              </div>{" "}
            </div>
          </div>
        </>
      )}
      {certificateRequested && !certIssued && !needsCorrection && (
        <StatusCard
          textContent={
            <>
              You requested a certificate on <strong>{requestedDateText}</strong>!{" "}
              <br />
              <br />
              Please give up to 1 week for your request to be reviewed. Once
              approved, your certificate will be available to download here and
              will be sent to your email as well.
            </>
          }
          type="pending"
        />
      )}
      {needsCorrection && (
        <StatusCard
          textContent={
            <>
              <strong>
                Your project(s) needs some corrections before you can receive a
                certificate.
              </strong>
              <br />
              Please check the discussion for feedback and make any edits to your
              project(s) as needed. Afterwards, request a certificate again.
            </>
          }
          type="error"
        />
      )}
      <div className="btn-wrapper">
        {!certIssued && (
          <>
            {!certificateRequested && hasStarted && (
              <PixelButton
                variant="blue"
                disabled={completedProjects !== numProjectsRequired}
                onClick={() => showCertPopup()}
              >
                Request Certificate
              </PixelButton>
            )}
            {(!hasToken || !hasStarted) && (
              <PixelButton
                variant="subtle"
                size="small"
                onClick={() =>
                  setViewerInfo({
                    course: internalCourseName,
                    title: `Example ${catalogName} Certificate`,
                  })
                }
              >
                View example certificate
              </PixelButton>
            )}
          </>
        )}
        {needsCorrection && (
          <PixelButton variant="blue" onClick={() => showCertPopup()}>
            Request Certificate again
          </PixelButton>
        )}
      </div>
    </CertificateContainer>
  );
}
