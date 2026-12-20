import React, { createContext, useContext, useState, useEffect } from "react";
import styled, { useTheme } from "styled-components";
import { createPortal } from "react-dom";

const TooltipContext = createContext(null);

function Arrow({ position, customColor }) {
  const theme = useTheme();
  const positionStyles = {
    top: { top: "90%", left: "50%", transform: "translateX(-50%) rotate(-90deg)" },
    bottom: { bottom: "90%", left: "50%", transform: "translateX(-50%) rotate(90deg)" },
    left: { top: "50%", left: "99.5%", transform: "translateY(-50%) rotate(180deg)" },
    right: { top: "50%", right: "99%", transform: "translateY(-50%)" },
    "top-left": { top: "90%", left: "10%", transform: "rotate(-90deg)" },
    "top-right": { top: "90%", right: "10%", transform: "rotate(-90deg)" },
    "bottom-left": { bottom: "90%", left: "10%", transform: "rotate(90deg)" },
    "bottom-right": { bottom: "90%", right: "10%", transform: "rotate(90deg)" },
  };
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="6"
      height="12"
      viewBox="0 0 6 12"
      fill="none"
      className={`arrow arrow-${position}`}
      style={{
        position: "absolute",
        ...(positionStyles[position] || {}),
      }}
    >
      <path d="M0 6L6 0L6 12L0 6Z" fill={customColor || theme.colors.text.primary} />
    </svg>
  );
}

const StyledTooltip = styled.div`
  position: fixed;
  padding: 8px 12px;
  border-radius: 4px;
  font-size: 14px;
  max-width: 250px;
  z-index: 1000;
  pointer-events: none;
  opacity: ${(props) => (props.visible ? 1 : 0)};
  transition: opacity 0.2s ease-in-out;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);

  display: flex;
  padding: 8px 12px;
  justify-content: center;
  align-items: center;
  border-radius: 4px;
  background: ${(props) => props.customColor || props.theme.colors.text.primary};
  font-family: "Mulish", sans-serif;

  color: ${(props) =>
    props.customTextColor || props.theme.colors.background.grey.primary};
  font-size: 14px;
  font-weight: 600;
  line-height: normal;
  text-align: center;
  z-index: 99999;
`;

function ClientOnlyPortal({ children }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);
  return mounted ? createPortal(children, document.body) : null;
}

export function GlobalTooltipProvider({ children }) {
  const [tooltip, setTooltip] = useState({
    visible: false,
    content: "",
    targetRect: null,
    position: "top",
    showArrow: true,
    customColor: undefined,
    customTextColor: undefined,
  });

  useEffect(() => {
    if (!tooltip.visible) return;
    function scrollHandler() {
      setTooltip((prev) => ({ ...prev, visible: false }));
    }
    document.addEventListener("scroll", scrollHandler, {
      passive: true,
      capture: true,
    });
    return () =>
      document.removeEventListener("scroll", scrollHandler, { capture: true });
  }, [tooltip.visible]);

  const showTooltip = (content, target, position = "top", opts = {}) => {
    if (
      typeof window !== "undefined" &&
      !window.matchMedia("(hover: hover)").matches
    ) {
      return;
    }
    const targetRect = target?.getBoundingClientRect();
    setTooltip({
      visible: true,
      content,
      targetRect,
      position,
      ...opts,
    });
  };

  const hideTooltip = () => {
    setTooltip((prev) => ({ ...prev, visible: false }));
  };

  const getPositionStyle = () => {
    if (!tooltip.targetRect) return { top: 0, left: 0 };
    const { targetRect: rect, position } = tooltip;
    switch (position) {
      case "bottom":
        return {
          left: rect.left + rect.width / 2,
          top: rect.bottom + 10,
          transform: "translateX(-50%)",
        };
      case "left":
        return {
          left: rect.left - 10,
          top: rect.top + rect.height / 2,
          transform: "translate(-100%, -50%)",
        };
      case "right":
        return {
          left: rect.right + 10,
          top: rect.top + rect.height / 2,
          transform: "translateY(-50%)",
        };
      case "top-left":
        return {
          left: rect.left,
          top: rect.top - 10,
          transform: "translateY(-100%)",
        };
      case "top-right":
        return {
          width: 180,
          left: rect.right - 180,
          top: rect.top - 10,
          transform: "translateY(-100%)",
        };
      case "bottom-left":
        return { left: rect.left, top: rect.bottom + 20 };
      case "bottom-right":
        return { width: 180, left: rect.right - 180, top: rect.bottom + 20 };
      case "top":
      default:
        return {
          left: rect.left + rect.width / 2,
          top: rect.top - 10,
          transform: "translate(-50%, -100%)",
        };
    }
  };

  return (
    <TooltipContext.Provider value={{ showTooltip, hideTooltip }}>
      {children}
      {tooltip.content && (
        <ClientOnlyPortal>
          <StyledTooltip
            visible={tooltip.visible}
            customColor={tooltip.customColor}
            customTextColor={tooltip.customTextColor}
            style={getPositionStyle()}
          >
            {tooltip.content}
            {tooltip.showArrow !== false && (
              <Arrow position={tooltip.position} customColor={tooltip.customColor} />
            )}
          </StyledTooltip>
        </ClientOnlyPortal>
      )}
    </TooltipContext.Provider>
  );
}

export function useTooltip() {
  const ctx = useContext(TooltipContext);
  if (!ctx) {
    throw new Error("useTooltip must be used within a GlobalTooltipProvider");
  }
  return ctx;
}
