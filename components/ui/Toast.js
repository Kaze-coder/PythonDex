import React, { useContext, useEffect, useState } from "react";
import Link from "next/link";
import styled, { keyframes, ThemeContext } from "styled-components";
import {
  useDispatch,
  useSelector,
  selectToasts,
  removeToastAction,
} from "../../store/AppStoreContext";
import { PixelCheck } from "./NotificationIcons";

const scaleIn = keyframes`
  from { transform: scale(0.8); visibility: hidden; opacity: 0; }
  to { transform: scale(1); visibility: visible; opacity: 1; }
`;
const slideIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;
const slideOut = keyframes`
  from { opacity: 1; transform: translateY(0); }
  to { opacity: 0; transform: translateY(-20px); display: none; }
`;

const Container = styled.div`
  position: fixed;
  bottom: 3rem;
  left: 50%;
  color: ${({ theme }) => theme.colors.semantic.text.primary};
  z-index: 9999;
  transform: translateX(-50%);
  background-color: transparent;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  gap: 10px;

  .animate { animation: ${scaleIn} 0.2s ease-in; }
  &.animate-exit { animation: ${scaleIn} 0.2s ease-out; }
`;

const Item = styled.span`
  padding: 16px;
  border-radius: 8px;
  animation:
    ${slideIn} 0.3s ease-in,
    ${slideOut} 0.3s ease-out 3s forwards;
  display: flex;
  align-items: center;
  gap: 12px;
  background: ${({ theme }) => theme.colors.semantic.text.primary};
  color: ${({ theme }) => theme.colors.semantic.background.grey.primary};
  font-family: "Mulish", sans-serif;
  font-size: 16px;
  font-weight: 500;
  line-height: 150%;
  white-space: nowrap;

  .icon { width: 24px; height: 24px; }
  a { color: inherit; font-weight: 700; }

  &.warning {
    background-color: ${({ theme }) => theme.colors.background.red.tertiary};
    color: ${({ theme }) => theme.colors.text.primary};
  }
`;

export default function Toast() {
  const dispatch = useDispatch();
  const toasts = useSelector(selectToasts);
  const theme = useContext(ThemeContext);
  const [bottomRem, setBottomRem] = useState(2);

  useEffect(() => {
    setBottomRem(document.getElementById("challenge-footer-container") ? 5 : 2);
    const timers = toasts.map((t) => setTimeout(() => dispatch(removeToastAction(t.id)), t.timeout ?? 3500));
    return () => timers.forEach(clearTimeout);
  }, [dispatch, toasts]);

  return (
    <Container data-bottom-rem={bottomRem}>
      {toasts.map((t) => (
        <Item key={t.id} className={t.type}>
          {t.type === "success" && <PixelCheck className="icon" fill={theme.colors.semantic.border.grey.dark} />}
          {t.message}
          {t.linkHref && t.linkLabel && <Link href={t.linkHref}>{t.linkLabel}</Link>}
        </Item>
      ))}
    </Container>
  );
}
