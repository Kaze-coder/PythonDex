import React, { useContext, useEffect, useRef, useState } from "react";
import { useRouter } from "next/router";
import styled, { keyframes, ThemeContext } from "styled-components";
import {
  useDispatch,
  useSelector,
  selectOverlayNotifications,
  selectCodeEval,
  removeOverlayNotificationAction,
  removeAllOverlayNotificationAction,
} from "../../store/AppStoreContext";
import { PixelClose, XPStar } from "./NotificationIcons";

// Port of Codédex OverlayNotification (pages/_app chunk).
const slideUp = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const typeCss = ({ type, theme }) => {
  const c = theme.colors;
  switch (type) {
    case "success":
      return `border: 2px solid ${c.background.green.tertiary}; background: ${c.semantic.background.green.primary};`;
    case "warning":
      return `border: 2px solid ${c.palette.yellow["500"]}; background: ${c.semantic.background.yellow.primary};`;
    case "info":
      return `background: ${c.palette.blue["500"]}; border: 2px solid ${c.palette.blue["700"]};`;
    case "error":
      return `background: ${c.background.red.primary}; border: 2px solid ${c.background.red.tertiary};`;
    case "xp":
    case "badge":
      return `border: 2px solid ${c.background.blue.tertiary}; background: ${c.background.blue.primary};`;
    case "ai":
      return `border: 2px solid ${c.background.yellow.tertiary}; background: ${c.background.yellow.primary}; width: 480px; padding: 16px;`;
    default:
      return `border: 2px solid ${c.border.grey.light}; background: ${c.background.grey.primary};`;
  }
};

const Card = styled.div`
  ${({ theme }) => theme.breakpoints.xs} {
    width: 367px;
    max-width: calc(100% - 2rem);
    border-radius: 8px;
    padding: 16px 20px;
    animation: ${slideUp} 0.25s ease-in;
    box-shadow: 0px 4px 12px ${({ theme }) => theme.colors.background.grey.boxshadow};
    ${typeCss}
  }
  ${({ theme }) => theme.breakpoints.sm} {
    ${({ type }) => (type === "ai" ? "width: 480px;" : "")}
  }
`;

const Root = styled.div`
  ${({ theme }) => theme.breakpoints.xs} {
    position: fixed;
    right: 0px;
    bottom: ${({ $hasFooter }) => ($hasFooter ? "76px" : "16px")};
    color: ${({ theme }) => theme.colors.semantic.background.grey.primary};
    z-index: 9999;
    background-color: transparent;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    gap: 10px;
    width: 100%;
    pointer-events: none;
    & > * { pointer-events: auto; }
  }
  ${({ theme }) => theme.breakpoints.sm} {
    right: 24px;
    bottom: ${({ $hasFooter }) => ($hasFooter ? "88px" : "24px")};
    width: fit-content;
    align-items: end;
  }
`;

const textBlock = `
  display: flex;
  flex-direction: column;
  gap: 4px;
  h2 {
    margin: 0;
    font-family: "Mulish", sans-serif;
    font-size: 16px;
    font-style: normal;
    font-weight: 700;
    line-height: 150%;
  }
  p {
    margin: 0;
    font-family: "Mulish", sans-serif;
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 150%;
  }
`;

const IconRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
  .close { position: absolute; top: -2px; right: -6px; }
  .row { display: flex; gap: 16px; align-items: center; }
  .row > span { font-size: 24px; }
  .text {
    ${textBlock}
    h2 { color: ${({ theme }) => theme.colors.semantic.text.primary}; }
    p { color: ${({ theme }) => theme.colors.text.secondary}; }
  }
`;

const OopsBlock = styled.div`
  width: 100%;
  display: flex;
  flex-flow: column nowrap;
  gap: 4px;
  align-items: start;
  font-family: Mulish, sans-serif;
  color: ${({ theme }) => theme.colors.semantic.text.accent.yellow};
  padding-right: 20px;
  h2 {
    margin: 0px;
    color: ${({ theme }) => theme.colors.text.primary};
    font-family: "Mulish", sans-serif;
    font-size: 16px;
    font-weight: 700;
    line-height: 150%;
  }
  p {
    margin: 0;
    color: ${({ theme }) => theme.colors.text.primary};
    font-family: "Mulish", sans-serif;
    font-size: 16px;
    font-weight: 500;
    line-height: 150%;
  }
`;

const Relative = styled.div`
  position: relative;
  .close { position: absolute; top: ${({ $off }) => $off}; right: ${({ $off }) => $off}; }
`;

const BadgeRow = styled.div`
  display: flex;
  align-items: start;
  gap: 16px;
  font-family: "Mulish", sans-serif;
  * { margin: 0px; }
  img { width: 32px; height: 32px; flex-shrink: 0; image-rendering: pixelated; }
  .badge-info {
    display: flex;
    flex-direction: column;
    gap: 4px;
    flex: 1;
    .name { color: ${({ theme }) => theme.colors.text.primary}; font-size: 16px; font-weight: 700; line-height: 150%; }
    .requirement { color: ${({ theme }) => theme.colors.text.secondary}; font-size: 14px; font-weight: 500; line-height: 150%; }
  }
`;

function CloseButton({ id, smooth }) {
  const dispatch = useDispatch();
  const theme = useContext(ThemeContext);
  const [hover, setHover] = useState(false);
  return (
    <div className="close">
      <PixelClose
        className="nes-pointer"
        role="button"
        aria-label="Close notification"
        style={smooth ? { transition: "fill 0.3s ease", cursor: "pointer" } : { cursor: "pointer" }}
        onClick={() => dispatch(removeOverlayNotificationAction(id))}
        onMouseOver={() => setHover(true)}
        onMouseOut={() => setHover(false)}
        fill={hover ? theme.colors.semantic.text.primary : theme.colors.semantic.text.tertiary}
      />
    </div>
  );
}

function XP({ id, xp, message }) {
  const router = useRouter();
  const onChallenges = router.pathname?.includes("challenges");
  return (
    <IconRow>
      <div className="row">
        <XPStar />
        <div className="text">
          <h2>+{xp} XP</h2>
          <p>
            {message ||
              (onChallenges ? (
                "You just gained XP. Keep it up!"
              ) : (
                <>
                  You earned XP for this exercise. <br /> Keep it up!
                </>
              ))}
          </p>
        </div>
      </div>
      <CloseButton id={id} />
    </IconRow>
  );
}

function Success({ id }) {
  return (
    <IconRow>
      <div className="row">
        <span>{"\uD83C\uDF89"}</span>
        <div className="text">
          <h2>You got it!</h2>
          <p>Press &quot;Next&quot; to continue.</p>
        </div>
      </div>
      <CloseButton id={id} smooth />
    </IconRow>
  );
}

function AiStates({ id }) {
  const codeEval = useSelector(selectCodeEval);
  const states = {
    "regex-incorrect-answer": (
      <OopsBlock>
        <h2>Oops, try again!</h2>
        <p className="regex-hint">{codeEval?.hint}</p>
      </OopsBlock>
    ),
    "incorrect-answer": (
      <OopsBlock>
        <h2>Oops, your answer doesn&apos;t look right</h2>
        <p className="regex-hint">{codeEval?.hint}</p>
      </OopsBlock>
    ),
    error: (
      <OopsBlock>
        <h2>Oops, try again!</h2>
        <p className="regex-hint">{codeEval?.hint}</p>
      </OopsBlock>
    ),
  };
  return (
    <Relative $off="-4px">
      {codeEval?.flow === "check-answer" && states[codeEval.state]}
      <CloseButton id={id} />
    </Relative>
  );
}

function Warning({ id, message }) {
  return (
    <Relative $off="-10px">
      <OopsBlock>
        <h2>Oops, try again!</h2>
        <p className="regex-hint">{message}</p>
      </OopsBlock>
      <CloseButton id={id} />
    </Relative>
  );
}

function BadgeEarned({ id, badge }) {
  if (!badge) return null;
  return (
    <BadgeRow>
      <img src={badge.icon} alt="badge icon" />
      <div className="badge-info">
        <p className="name">New Badge: {badge.name}</p>
        <p className="requirement">{badge.requirement}</p>
      </div>
      <CloseButton id={id} />
    </BadgeRow>
  );
}

function Content(n) {
  switch (n.type) {
    case "success":
      return <Success id={n.id} />;
    case "warning":
      return <Warning id={n.id} message={n.message} />;
    case "xp":
      return <XP id={n.id} xp={n.xp} message={n.message} />;
    case "ai":
      return <AiStates id={n.id} />;
    case "badge":
      return <BadgeEarned id={n.id} badge={n.badge} />;
    default:
      return <div />;
  }
}

const hasFooterPath = (p = "") =>
  /^\/[^/]+\/\[challenge\]$/.test(p) ||
  p.split("/").includes("challenges") ||
  p.split("/").includes("checkpoint-project") ||
  p.split("/").includes("final-project");

export default function OverlayNotification() {
  const dispatch = useDispatch();
  const list = useSelector(selectOverlayNotifications);
  const router = useRouter();
  const [shown, setShown] = useState({});
  const lastShownAt = useRef(0);
  const timers = useRef({});

  // Drop bookkeeping for removed notifications.
  useEffect(() => {
    const ids = new Set(list.map((n) => n.id));
    Object.keys(timers.current).forEach((k) => {
      if (!ids.has(k)) {
        clearTimeout(timers.current[k]);
        delete timers.current[k];
      }
    });
    setShown((prev) => {
      const next = Object.fromEntries(Object.entries(prev).filter(([k]) => ids.has(k)));
      return Object.keys(next).length === Object.keys(prev).length ? prev : next;
    });
  }, [list]);

  // Reveal queued notifications one by one, 400ms apart.
  useEffect(() => {
    const pending = list.find((n) => !shown[n.id]);
    if (!pending) return undefined;
    const wait = Math.max(0, 400 - (Date.now() - lastShownAt.current));
    const t = setTimeout(() => {
      lastShownAt.current = Date.now();
      setShown((prev) => ({ ...prev, [pending.id]: true }));
    }, wait);
    return () => clearTimeout(t);
  }, [list, shown]);

  // Auto-dismiss non-persistent ones after 3s.
  useEffect(() => {
    list.forEach((n) => {
      if (!n.persist && shown[n.id] && !timers.current[n.id]) {
        timers.current[n.id] = setTimeout(() => dispatch(removeOverlayNotificationAction(n.id)), 3000);
      }
    });
  }, [dispatch, list, shown]);

  useEffect(() => {
    const t = timers.current;
    return () => Object.values(t).forEach(clearTimeout);
  }, []);

  useEffect(() => {
    const clear = () => dispatch(removeAllOverlayNotificationAction());
    router.events.on("routeChangeStart", clear);
    return () => router.events.off("routeChangeStart", clear);
  }, [dispatch, router.events]);

  return (
    <Root $hasFooter={hasFooterPath(router.pathname)} aria-live="polite">
      {list
        .filter((n) => shown[n.id])
        .map((n) => (
          <Card key={n.id} type={n.type} role="status">
            <Content {...n} />
          </Card>
        ))}
    </Root>
  );
}
