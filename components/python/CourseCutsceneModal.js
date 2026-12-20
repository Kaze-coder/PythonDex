import React from "react";
import styled, { keyframes } from "styled-components";
import { useRouter } from "next/router";
import {
  useSelector,
  useDispatch,
  selectModal,
  selectCourseTotalXp,
  selectCourseXpEarned,
  setModalAction,
  setStartCourseAction,
} from "../../store/AppStoreContext";
import PixelButton from "../ui/PixelButton";

const popIn = keyframes`
  from {
    transform: scale(0.92);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
`;

const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 10000;
  background: rgba(2, 6, 23, 0.72);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
`;

const Card = styled.div`
  animation: ${popIn} 0.2s ease-out;
  width: 540px;
  max-width: 95vw;
  background: ${({ theme }) => theme.colors.background.grey.primary};
  border: 3px solid ${({ theme }) => theme.colors.border.grey.primary};
  border-radius: 12px;
  padding: 28px 26px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.55);
  position: relative;
  color: ${({ theme }) => theme.colors.text.primary};
  font-family: "Mulish", sans-serif;

  .close-btn {
    all: unset;
    position: absolute;
    top: 10px;
    right: 16px;
    font-size: 26px;
    cursor: pointer;
    color: ${({ theme }) => theme.colors.text.secondary};
  }

  .hero {
    display: flex;
    align-items: center;
    gap: 16px;
    margin-bottom: 16px;

    img {
      width: 68px;
      height: 68px;
      object-fit: contain;
      image-rendering: pixelated;
    }

    h2 {
      margin: 0 0 4px;
      font-family: "PixelGridM", sans-serif;
      font-size: 22px;
    }

    .sub {
      margin: 0;
      font-size: 13px;
      color: ${({ theme }) => theme.colors.text.secondary};
    }
  }

  .dialogue {
    padding: 14px 16px;
    border-radius: 8px;
    background: ${({ theme }) => theme.colors.background.grey.secondary};
    border: 2px solid ${({ theme }) => theme.colors.border.grey.light};
    font-size: 15px;
    line-height: 1.6;
    margin-bottom: 20px;
  }

  .project-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-bottom: 20px;

    .proj-item {
      padding: 12px 14px;
      border-radius: 8px;
      border: 1px solid ${({ theme }) => theme.colors.border.grey.light};
      background: ${({ theme }) => theme.colors.background.grey.secondary};
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;

      strong {
        display: block;
        font-size: 15px;
        margin-bottom: 2px;
      }

      span {
        font-size: 13px;
        color: ${({ theme }) => theme.colors.text.secondary};
      }
    }
  }

  .actions {
    display: flex;
    gap: 10px;
    justify-content: flex-end;
  }
`;

export default function CourseCutsceneModal() {
  const modal = useSelector(selectModal);
  const dispatch = useDispatch();
  const router = useRouter();
  const totalXp = useSelector(selectCourseTotalXp({ courseName: "python" }));
  const earnedXp = useSelector(selectCourseXpEarned({ courseName: "python" }));

  if (!modal || modal.status !== "show") return null;
  if (modal.type !== "courseCutscene" && modal.type !== "requestCertPopup") return null;

  const props = modal.properties || {};
  const sceneType = modal.type === "requestCertPopup" ? "certificate" : props.type || "startCourse";

  const close = () => dispatch(setModalAction({ type: "", status: "hide", properties: {} }));

  const goTo = (href) => {
    dispatch(setStartCourseAction({ courseName: props.courseName || "python" }));
    close();
    router.push(href || "/python/01-setting-up");
  };

  return (
    <Backdrop onClick={close} role="dialog" aria-modal="true" aria-label="Course dialog">
      <Card onClick={(e) => e.stopPropagation()}>
        <button type="button" className="close-btn" onClick={close} aria-label="Close">
          ×
        </button>

        {sceneType === "startCourse" && (
          <>
            <div className="hero">
              <img src="/images/lumi/lumi-levitate.webp" alt="Lumi mascot" />
              <div>
                <h2>The Legend of Python</h2>
                <p className="sub">Chapter 1: Hello World awaits</p>
              </div>
            </div>
            <div className="dialogue">
              Welcome, traveler! Ready to learn Python from scratch? Write real Python code,
              run it in the terminal, earn XP, and unlock badges across 8 chapters and a final
              project.
            </div>
            <div className="actions">
              <PixelButton variant="subtle" size="small" onClick={close}>
                Stay Here
              </PixelButton>
              <PixelButton
                variant="yellow"
                size="small"
                onClick={() => goTo(props.linkTo || "/python/01-setting-up")}
              >
                Begin Quest →
              </PixelButton>
            </div>
          </>
        )}

        {sceneType === "checkpointProject" && (
          <>
            <div className="hero">
              <img src="/images/badges/python/control-flow.png" alt="Checkpoint Project" />
              <div>
                <h2>Checkpoint Projects</h2>
                <p className="sub">Practice Chapters 1–4 with a mini project</p>
              </div>
            </div>
            <div className="project-list">
              <div className="proj-item">
                <div>
                  <strong>1. Area Calculator</strong>
                  <span>Calculate areas of triangles, rectangles, squares, and circles.</span>
                </div>
                <PixelButton
                  variant="blue"
                  size="small"
                  onClick={() => goTo("/python/final-project")}
                >
                  Open
                </PixelButton>
              </div>
              <div className="proj-item">
                <div>
                  <strong>2. Rock Paper Scissors</strong>
                  <span>Build an interactive terminal game against the CPU.</span>
                </div>
                <PixelButton
                  variant="blue"
                  size="small"
                  onClick={() => goTo("/python/final-project")}
                >
                  Open
                </PixelButton>
              </div>
              <div className="proj-item">
                <div>
                  <strong>3. Terminal Adventure</strong>
                  <span>Craft a branching text RPG using if/elif/else and loops.</span>
                </div>
                <PixelButton
                  variant="blue"
                  size="small"
                  onClick={() => goTo("/python/final-project")}
                >
                  Open
                </PixelButton>
              </div>
            </div>
            <div className="actions">
              <PixelButton variant="subtle" size="small" onClick={close}>
                Close
              </PixelButton>
            </div>
          </>
        )}

        {(sceneType === "finalProject" || sceneType === "credits") && (
          <>
            <div className="hero">
              <img src="/images/badges/goldenCourseBadges/python.png" alt="Golden Python Badge" />
              <div>
                <h2>
                  {sceneType === "credits" ? "Quest Complete!" : "Final Project Unlocked!"}
                </h2>
                <p className="sub">
                  XP Earned: {earnedXp} / {totalXp} XP
                </p>
              </div>
            </div>
            <div className="dialogue">
              {sceneType === "credits"
                ? "Congratulations on completing The Legend of Python! You've mastered variables, control flow, loops, lists, functions, classes, and modules."
                : "Put everything you learned across Chapters 1–8 together in your Python Final Project!"}
            </div>
            <div className="actions">
              <PixelButton variant="subtle" size="small" onClick={close}>
                Close
              </PixelButton>
              <PixelButton
                variant="yellow"
                size="small"
                onClick={() =>
                  goTo(sceneType === "credits" ? "/python" : "/python/final-project")
                }
              >
                {sceneType === "credits" ? "Back to Course Map" : "Open Final Project →"}
              </PixelButton>
            </div>
          </>
        )}

        {sceneType === "certificate" && (
          <>
            <div className="hero">
              <img src="/images/badges/goldenCourseBadges/python.png" alt="Certificate" />
              <div>
                <h2>Python Certificate</h2>
                <p className="sub">
                  Progress: {earnedXp} / {totalXp} XP
                </p>
              </div>
            </div>
            <div className="dialogue">
              {earnedXp >= totalXp && totalXp > 0
                ? "You have earned enough XP across The Legend of Python! Keep building and reviewing your solutions."
                : `Complete the Python exercises and Final Project (${earnedXp}/${totalXp} XP earned so far) to finish The Legend of Python.`}
            </div>
            <div className="actions">
              <PixelButton variant="yellow" size="small" onClick={() => goTo("/python/final-project")}>
                Go to Final Project
              </PixelButton>
            </div>
          </>
        )}
      </Card>
    </Backdrop>
  );
}
