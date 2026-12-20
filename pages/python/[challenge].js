import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Head from "next/head";
import styled from "styled-components";
import exercisesData from "../../data/pythonExercises.json";
import {
  useSelector,
  useDispatch,
  selectUserProgressState,
  selectNextChallengeForDispatch,
  selectUserCurrentCourseBadges,
  setCompleteChallengeAction,
  saveChallengeCodeAction,
} from "../../store/AppStoreContext";
import useWindowSize from "../../hooks/useWindowSize";
import GlobalHeader from "../../components/layout/GlobalHeader";
import ExerciseMdxRenderer from "../../components/python/exercise/ExerciseMdxRenderer";
import CodeEditorPanel from "../../components/python/exercise/CodeEditorPanel";
import TerminalPanel from "../../components/python/exercise/TerminalPanel";
import ExerciseFooter from "../../components/python/exercise/ExerciseFooter";
import CourseSettingsModal from "../../components/python/exercise/CourseSettingsModal";

const DEFAULT_STARTER = "# Write code below 💖\n\n";

function buildInitialFiles(exercise) {
  if (Array.isArray(exercise?.editorFiles) && exercise.editorFiles.length > 0) {
    const merged = {};
    for (const obj of exercise.editorFiles) {
      if (obj && typeof obj === "object") {
        Object.entries(obj).forEach(([name, content]) => {
          merged[name] = typeof content === "string" ? content : DEFAULT_STARTER;
        });
      }
    }
    if (Object.keys(merged).length > 0) return merged;
  }
  const primary = exercise?.filenames?.[0] || "main.py";
  return { [primary]: DEFAULT_STARTER };
}

function getDefaultStdin(markdown = "") {
  const m = markdown.match(/```sh\s*\n([\s\S]*?)```/);
  if (!m) return "";
  return "";
}

const WorkspaceShell = styled.div`
  position: fixed;
  top: 56px;
  left: 0;
  right: 0;
  bottom: 60px;
  display: flex;
  flex-direction: column;
  background: ${({ theme }) => theme.colors.background.grey.primary};
  overflow: hidden;

  .mobile-tabs {
    display: flex;
    height: 44px;
    min-height: 44px;
    background: ${({ theme }) => theme.colors.background.grey.secondary};
    border-bottom: 1px solid ${({ theme }) => theme.colors.border.grey.light};

    button {
      flex: 1;
      border: none;
      background: transparent;
      color: ${({ theme }) => theme.colors.text.secondary};
      font-family: "Mulish", sans-serif;
      font-size: 14px;
      font-weight: 700;
      cursor: pointer;
      border-bottom: 2px solid transparent;

      &.active {
        color: ${({ theme }) => theme.colors.text.primary};
        border-bottom-color: #facc15;
        background: ${({ theme }) => theme.colors.background.grey.primary};
      }
    }
  }

  .desktop-split {
    flex: 1;
    min-height: 0;
    display: flex;
    width: 100%;
    height: 100%;
  }

  .left-pane {
    height: 100%;
    min-width: 280px;
    overflow: hidden;
    border-right: 1px solid ${({ theme }) => theme.colors.border.grey.light};
  }

  .right-pane {
    flex: 1;
    min-width: 320px;
    height: 100%;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  .editor-pane {
    min-height: 180px;
    overflow: hidden;
  }

  .terminal-pane {
    flex: 1;
    min-height: 140px;
    overflow: hidden;
  }

  .v-resizer {
    width: 5px;
    cursor: col-resize;
    background: ${({ theme }) => theme.colors.border.grey.light};
    flex-shrink: 0;
    transition: background 0.15s;

    &:hover {
      background: #2cbaff;
    }
  }

  .h-resizer {
    height: 5px;
    cursor: row-resize;
    background: ${({ theme }) => theme.colors.border.grey.light};
    flex-shrink: 0;
    transition: background 0.15s;

    &:hover {
      background: #2cbaff;
    }
  }

  .mobile-pane {
    flex: 1;
    min-height: 0;
    overflow: hidden;
  }
`;

export default function PythonExercisePage({ exercise }) {
  const dispatch = useDispatch();
  const { width } = useWindowSize();
  const isMobile = width > 0 && width < 960;

  const progress = useSelector(selectUserProgressState);
  const badgesEarned = useSelector(selectUserCurrentCourseBadges({ courseName: "python" }));
  const {
    previousChallengeLink,
    nextChallengeLink,
    lastChallengeOfTheChapter,
  } = useSelector(
    selectNextChallengeForDispatch({
      currentChallengeLink: exercise?.slug,
      courseName: "python",
    })
  );

  const [files, setFiles] = useState(() => buildInitialFiles(exercise));
  const [activeFile, setActiveFile] = useState(
    () => Object.keys(buildInitialFiles(exercise))[0]
  );
  const [stdin, setStdin] = useState(() => getDefaultStdin(exercise?.markdown));
  const [output, setOutput] = useState(null);
  const [hasRun, setHasRun] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [fireConfetti, setFireConfetti] = useState(false);
  const [showBadgeModal, setShowBadgeModal] = useState(false);
  const [passedPulse, setPassedPulse] = useState(false);
  const [failedPulse, setFailedPulse] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [mobileTab, setMobileTab] = useState("learn");

  const [leftRatio, setLeftRatio] = useState(44);
  const [editorRatio, setEditorRatio] = useState(64);
  const shellRef = useRef(null);
  const rightRef = useRef(null);
  const draggingRef = useRef(null);

  // Sync starter / saved code on exercise navigation
  useEffect(() => {
    const starter = buildInitialFiles(exercise);
    const saved = progress?.python?.savedCode?.[exercise?.slug];
    if (saved && typeof saved === "object" && Object.keys(saved).length > 0) {
      setFiles({ ...starter, ...saved });
      setActiveFile(Object.keys({ ...starter, ...saved })[0]);
    } else if (typeof saved === "string" && saved.length > 0) {
      const firstKey = Object.keys(starter)[0];
      setFiles({ ...starter, [firstKey]: saved });
      setActiveFile(firstKey);
    } else {
      setFiles(starter);
      setActiveFile(Object.keys(starter)[0]);
    }
    setOutput(null);
    setHasRun(false);
    setFeedback(null);
    setFireConfetti(false);
    setShowBadgeModal(false);
    setPassedPulse(false);
    setFailedPulse(false);
    setMobileTab("learn");
  }, [exercise?.slug]);

  const isCompleted = useMemo(() => {
    const ch = progress?.python?.chapters?.[exercise?.chapterName];
    return ch?.challenges?.[exercise?.challengeNameWithoutIndex]?.status === "complete";
  }, [progress, exercise]);

  // Split pane dragging
  useEffect(() => {
    const onMove = (e) => {
      if (!draggingRef.current) return;
      if (draggingRef.current === "v" && shellRef.current) {
        const rect = shellRef.current.getBoundingClientRect();
        const pct = ((e.clientX - rect.left) / rect.width) * 100;
        setLeftRatio(Math.min(70, Math.max(25, pct)));
      } else if (draggingRef.current === "h" && rightRef.current) {
        const rect = rightRef.current.getBoundingClientRect();
        const pct = ((e.clientY - rect.top) / rect.height) * 100;
        setEditorRatio(Math.min(80, Math.max(28, pct)));
      }
    };
    const onUp = () => {
      draggingRef.current = null;
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
  }, []);

  const handleChangeCode = useCallback(
    (filename, nextCode) => {
      setFiles((prev) => {
        const updated = { ...prev, [filename]: nextCode };
        dispatch(
          saveChallengeCodeAction({
            courseName: "python",
            slug: exercise.slug,
            code: updated,
          })
        );
        return updated;
      });
    },
    [dispatch, exercise?.slug]
  );

  const runPython = useCallback(async () => {
    setIsRunning(true);
    setHasRun(true);
    setFeedback(null);
    setPassedPulse(false);
    setFailedPulse(false);
    if (isMobile) setMobileTab("output");

    const fileList = Object.entries(files).map(([name, content]) => ({ name, content }));
    const entryFile = fileList.find((f) => f.name === "main.py")?.name || activeFile;

    try {
      const res = await fetch("/api/run-python", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          files: fileList,
          entryFile,
          stdin: stdin.replace(/\\n/g, "\n"),
        }),
      });
      const data = await res.json();
      setOutput(data);
      return data;
    } catch (err) {
      const errResult = {
        stdout: "",
        stderr: err?.message || "Failed to execute Python code",
        exitCode: 1,
      };
      setOutput(errResult);
      return errResult;
    } finally {
      setIsRunning(false);
    }
  }, [files, activeFile, stdin, isMobile]);

  const markComplete = useCallback(() => {
    const hadBadge = exercise?.newBadge && badgesEarned.includes(exercise.newBadge);
    dispatch(
      setCompleteChallengeAction({
        courseName: "python",
        chapterName: exercise.chapterName,
        challengeName: exercise.challengeNameWithoutIndex,
        nextSlug: nextChallengeLink || exercise.slug,
        xp: exercise.xP || 10,
        code: files,
      })
    );
    setFireConfetti(true);
    setPassedPulse(true);
    setTimeout(() => setFireConfetti(false), 1600);
    setFeedback({
      type: "success",
      title: `Exercise Complete! +${exercise.xP || 10} XP`,
      message: nextChallengeLink
        ? "Nice work! Click Next in the bottom bar to continue your quest."
        : "Awesome! You completed the Python course!",
    });
    if ((lastChallengeOfTheChapter || exercise?.newBadge) && exercise?.badgeImage && !hadBadge) {
      setShowBadgeModal(true);
    }
  }, [dispatch, exercise, nextChallengeLink, files, lastChallengeOfTheChapter, badgesEarned]);

  const handleSubmitAnswer = useCallback(async () => {
    if (exercise?.skipCodeEval) {
      markComplete();
      return;
    }

    const combinedCode = Object.values(files).join("\n");
    const checks = exercise?.regexChecks || {};
    for (const key of Object.keys(checks)) {
      const [pattern, message] = checks[key] || [];
      if (!pattern) continue;
      try {
        const re = new RegExp(pattern, "m");
        if (!re.test(combinedCode)) {
          setFailedPulse(true);
          setFeedback({
            type: "error",
            title: "Not quite yet!",
            message: message || "Check your code against the instructions and try again.",
          });
          if (isMobile) setMobileTab("learn");
          return;
        }
      } catch {
        // Ignore malformed pattern
      }
    }

    const result = await runPython();
    if (!result || result.exitCode !== 0 || result.stderr) {
      setFailedPulse(true);
      setFeedback({
        type: "error",
        title: "Your code has an error",
        message: result?.stderr
          ? "Fix the Python error shown in the Terminal and check again."
          : "Execution did not finish cleanly.",
      });
      return;
    }

    if (!combinedCode.replace(/#.*$/gm, "").trim()) {
      setFailedPulse(true);
      setFeedback({
        type: "error",
        title: "No code written",
        message: "Write your Python solution in the editor before submitting.",
      });
      return;
    }

    markComplete();
  }, [exercise, files, runPython, markComplete, isMobile]);

  const handleResetExercise = useCallback(() => {
    const starter = buildInitialFiles(exercise);
    setFiles(starter);
    setActiveFile(Object.keys(starter)[0]);
    setOutput(null);
    setHasRun(false);
    setFeedback(null);
    dispatch(
      saveChallengeCodeAction({
        courseName: "python",
        slug: exercise.slug,
        code: starter,
      })
    );
  }, [dispatch, exercise]);

  const handleLoadSolution = useCallback(() => {
    const sols = exercise?.solutionFiles || [];
    if (sols.length === 0) return;
    const next = { ...files };
    sols.forEach((s) => {
      if (s?.name) next[s.name] = s.code || "";
    });
    setFiles(next);
    setActiveFile(sols[0].name);
    dispatch(
      saveChallengeCodeAction({
        courseName: "python",
        slug: exercise.slug,
        code: next,
      })
    );
  }, [dispatch, exercise, files]);

  const nextHref =
    nextChallengeLink && nextChallengeLink !== exercise?.slug
      ? `/python/${nextChallengeLink}`
      : "/python";

  return (
    <>
      <Head>
        <title>{exercise?.title} | Learn Python - Codédex</title>
      </Head>

      <GlobalHeader
        learningEnv="course"
        exerciseInfo={exercise}
        onOpenSettings={() => setSettingsOpen(true)}
      />

      <WorkspaceShell ref={shellRef}>
        {isMobile ? (
          <>
            <div className="mobile-tabs">
              <button
                type="button"
                className={mobileTab === "learn" ? "active" : ""}
                onClick={() => setMobileTab("learn")}
              >
                Learn
              </button>
              <button
                type="button"
                className={mobileTab === "code" ? "active" : ""}
                onClick={() => setMobileTab("code")}
              >
                Code
              </button>
              <button
                type="button"
                className={mobileTab === "output" ? "active" : ""}
                onClick={() => setMobileTab("output")}
              >
                Terminal
              </button>
            </div>
            <div className="mobile-pane">
              {mobileTab === "learn" && (
                <ExerciseMdxRenderer
                  exercise={exercise}
                  feedback={feedback}
                  fireConfetti={fireConfetti}
                  showBadgeModal={showBadgeModal}
                  onCloseBadgeModal={() => setShowBadgeModal(false)}
                  isCompleted={isCompleted}
                />
              )}
              {mobileTab === "code" && (
                <CodeEditorPanel
                  files={files}
                  activeFile={activeFile}
                  onSelectFile={setActiveFile}
                  onChangeCode={handleChangeCode}
                  onRun={runPython}
                  onSubmitAnswer={handleSubmitAnswer}
                  isRunning={isRunning}
                  skipCodeEval={exercise?.skipCodeEval}
                  isCompleted={isCompleted}
                  exerciseTitle={exercise?.title}
                  solutionFiles={exercise?.solutionFiles}
                  onLoadSolution={handleLoadSolution}
                />
              )}
              {mobileTab === "output" && (
                <TerminalPanel
                  hasRun={hasRun}
                  isRunning={isRunning}
                  output={output}
                  stdin={stdin}
                  onChangeStdin={setStdin}
                  onClear={() => {
                    setOutput(null);
                    setHasRun(false);
                  }}
                  passedPulse={passedPulse}
                  failedPulse={failedPulse}
                />
              )}
            </div>
          </>
        ) : (
          <div className="desktop-split">
            <div className="left-pane" style={{ width: `${leftRatio}%` }}>
              <ExerciseMdxRenderer
                exercise={exercise}
                feedback={feedback}
                fireConfetti={fireConfetti}
                showBadgeModal={showBadgeModal}
                onCloseBadgeModal={() => setShowBadgeModal(false)}
                isCompleted={isCompleted}
              />
            </div>

            <div
              className="v-resizer"
              onMouseDown={() => {
                draggingRef.current = "v";
              }}
            />

            <div className="right-pane" ref={rightRef}>
              <div className="editor-pane" style={{ height: `${editorRatio}%` }}>
                <CodeEditorPanel
                  files={files}
                  activeFile={activeFile}
                  onSelectFile={setActiveFile}
                  onChangeCode={handleChangeCode}
                  onRun={runPython}
                  onSubmitAnswer={handleSubmitAnswer}
                  isRunning={isRunning}
                  skipCodeEval={exercise?.skipCodeEval}
                  isCompleted={isCompleted}
                  exerciseTitle={exercise?.title}
                  solutionFiles={exercise?.solutionFiles}
                  onLoadSolution={handleLoadSolution}
                />
              </div>

              <div
                className="h-resizer"
                onMouseDown={() => {
                  draggingRef.current = "h";
                }}
              />

              <div className="terminal-pane">
                <TerminalPanel
                  hasRun={hasRun}
                  isRunning={isRunning}
                  output={output}
                  stdin={stdin}
                  onChangeStdin={setStdin}
                  onClear={() => {
                    setOutput(null);
                    setHasRun(false);
                  }}
                  passedPulse={passedPulse}
                  failedPulse={failedPulse}
                />
              </div>
            </div>
          </div>
        )}
      </WorkspaceShell>

      <ExerciseFooter
        exercise={exercise}
        previousLink={previousChallengeLink || "/python"}
        nextLink={nextHref}
        isCompleted={isCompleted}
      />

      <CourseSettingsModal
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        onReset={handleResetExercise}
      />
    </>
  );
}

export async function getStaticPaths() {
  const paths = Object.keys(exercisesData).map((challenge) => ({
    params: { challenge },
  }));
  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const exercise = exercisesData[params.challenge] || null;
  if (!exercise) {
    return { notFound: true };
  }
  return {
    props: {
      exercise,
    },
  };
}
