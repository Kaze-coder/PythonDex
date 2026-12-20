import React, { useState } from "react";
import styled, { keyframes } from "styled-components";
import PixelButton from "../../ui/PixelButton";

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
  background: rgba(0, 0, 0, 0.55);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
`;

const ModalCard = styled.div`
  animation: ${popIn} 0.18s ease-out;
  width: 480px;
  max-width: 95vw;
  background: ${({ theme }) => theme.colors.background.grey.primary};
  border: 3px solid ${({ theme }) => theme.colors.border.grey.primary};
  border-radius: 8px;
  padding: 28px 24px;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 20px;

  .close-btn {
    all: unset;
    position: absolute;
    right: 14px;
    top: 10px;
    font-size: 24px;
    line-height: 1;
    cursor: pointer;
    color: ${({ theme }) => theme.colors.text.secondary};
    padding: 4px 8px;
    border-radius: 4px;
    &:hover {
      background: ${({ theme }) => theme.colors.background.grey.tertiary};
    }
  }

  h2 {
    margin: 0;
    color: ${({ theme }) => theme.colors.text.primary};
    text-align: center;
    font-family: "Mulish", sans-serif;
    font-size: 22px;
    font-weight: 700;
    line-height: 140%;
  }

  p {
    margin: 0;
    color: ${({ theme }) => theme.colors.text.secondary};
    text-align: center;
    font-family: "Mulish", sans-serif;
    font-size: 15px;
    line-height: 150%;
  }

  .btn-container {
    display: flex;
    gap: 10px;
    button {
      flex: 1;
    }
  }

  .reset-trigger {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    svg path {
      fill: ${({ theme }) => theme.colors.text.primary};
    }
  }
`;

export default function CourseSettingsModal({
  isOpen,
  onClose,
  onReset,
  resetTarget = "exercise",
}) {
  const [confirming, setConfirming] = useState(false);

  if (!isOpen) return null;

  const handleClose = () => {
    setConfirming(false);
    onClose();
  };

  const handleConfirmReset = () => {
    setConfirming(false);
    onReset();
    onClose();
  };

  return (
    <Backdrop onClick={handleClose} role="dialog" aria-modal="true" aria-label="Course settings">
      <ModalCard onClick={(e) => e.stopPropagation()}>
        <button type="button" className="close-btn" onClick={handleClose} aria-label="Close">
          ×
        </button>

        {confirming ? (
          <>
            <h2>Reset this {resetTarget}</h2>
            <p>
              Are you sure you want to reset this {resetTarget}? Your code changes will be lost. The
              rest of your course progress will not be affected.
            </p>
            <div className="btn-container">
              <PixelButton variant="subtle" size="small" onClick={() => setConfirming(false)}>
                Cancel
              </PixelButton>
              <PixelButton variant="red" size="small" onClick={handleConfirmReset}>
                Reset {resetTarget}
              </PixelButton>
            </div>
          </>
        ) : (
          <>
            <h2>Settings</h2>
            <PixelButton
              size="small"
              variant="subtle"
              className="reset-trigger"
              onClick={() => setConfirming(true)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 17 17" fill="none">
                <path d="M15.4336 9.59766C15.8906 9.73828 16.1367 10.1953 15.9961 10.6523C15.0117 13.9922 11.918 16.3125 8.4375 16.3125C5.66016 16.3125 3.09375 14.8008 1.6875 12.4453V16.0312C1.6875 16.5234 1.33594 16.875 0.84375 16.875C0.386719 16.875 0 16.5234 0 16.0312V10.4062C0 9.94922 0.386719 9.5625 0.84375 9.5625H6.46875C6.96094 9.5625 7.3125 9.94922 7.3125 10.4062C7.3125 10.8984 6.92578 11.25 6.46875 11.25H2.91797C3.97266 13.2891 6.08203 14.625 8.4375 14.625C11.1797 14.625 13.6406 12.7969 14.3789 10.1602C14.5195 9.70312 14.9766 9.45703 15.4336 9.59766ZM16.0664 0C16.5234 0 16.9102 0.386719 16.9102 0.84375V6.46875C16.9102 6.96094 16.5234 7.3125 16.0664 7.3125H10.4414C9.94922 7.3125 9.59766 6.96094 9.59766 6.46875C9.59766 6.01172 9.94922 5.625 10.4414 5.625H13.957C12.9023 3.62109 10.793 2.25 8.47266 2.25C5.73047 2.25 3.26953 4.11328 2.49609 6.71484C2.39062 7.17188 1.93359 7.41797 1.47656 7.27734C1.01953 7.17188 0.773438 6.67969 0.878906 6.25781C1.86328 2.91797 4.92188 0.5625 8.4375 0.5625C11.2148 0.5625 13.7812 2.07422 15.1875 4.46484V0.84375C15.1875 0.386719 15.5742 0 16.0664 0Z" />
              </svg>
              Reset this {resetTarget}
            </PixelButton>
          </>
        )}
      </ModalCard>
    </Backdrop>
  );
}
