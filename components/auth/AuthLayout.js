import React, { useState } from "react";
import styled from "styled-components";
import PixelBoxContainer from "../ui/PixelBoxContainer";
import BotAvatar from "../ui/BotAvatar";
import ObMessage from "../ui/ObMessage";

const ComputerMessageWrap = styled.div`
  display: flex;
  align-items: center;
  gap: 11px;

  .default-styles {
    margin-left: 10px;
  }

  .message-container {
    background: ${({ theme, $lightModeOnly }) =>
      $lightModeOnly
        ? theme.colors.palette.grey["100"]
        : theme.mode === "dark"
          ? theme.colors.palette.grey["800"]
          : theme.colors.palette.grey["100"]};

    .python-typewriter {
      span {
        color: ${({ theme, $lightModeOnly }) =>
          $lightModeOnly
            ? theme.colors.palette.grey["950"]
            : theme.mode === "dark"
              ? theme.colors.palette.grey["50"]
              : theme.colors.palette.grey["950"]};

        text-shadow: 0 2px 0
          ${({ theme, $lightModeOnly }) =>
            $lightModeOnly
              ? theme.colors.palette.grey["200"]
              : theme.mode === "dark"
                ? theme.colors.palette.grey["700"]
                : theme.colors.palette.grey["200"]};
      }
    }
  }
`;

export function ComputerMessage({
  text,
  lightModeOnly = false,
  height = "60px",
  typingSpeed = 25,
  verticle = false,
  setAction = () => {},
  avatarType = "codedex",
  state,
}) {
  return (
    <ComputerMessageWrap $lightModeOnly={lightModeOnly} className="computer-message">
      <BotAvatar avatarType={avatarType} state={state} />
      <ObMessage
        message={text}
        lightModeOnly={lightModeOnly}
        height={height}
        typingSpeed={typingSpeed}
        setAction={setAction}
        firstScene={verticle}
      />
    </ComputerMessageWrap>
  );
}

const AuthSkyStyled = styled.div`
  background-repeat: no-repeat;
  background-size: cover;
  min-height: 100vh;

  .top-layer {
    width: inherit;
    min-height: 100vh;
    display: flex;
    justify-content: center;
    background-repeat: no-repeat;
    background-size: cover;
    padding: 0rem 1rem 3rem 1rem;

    ${({ theme }) => theme.breakpoints.xs} {
      padding-top: calc(3.8rem + 24px);
    }

    ${({ theme }) => theme.breakpoints.sm} {
      padding-top: calc(3.8rem + 48px);
    }

    .container {
      display: flex;
      flex-direction: column;
      gap: 24px;
      width: 485px;
      max-width: 100%;

      ${({ theme }) => theme.breakpoints.xs} {
        .computer-message {
          display: none;
        }

        .page-title {
          display: inline-block;
          margin: 0px;
          font-family: "Mulish", sans-serif;
          color: #fff;
          text-align: center;
          font-size: 24px;
          font-style: normal;
          font-weight: 700;
          line-height: 150%;
        }
      }

      ${({ theme }) => theme.breakpoints.sm} {
        .computer-message {
          display: flex;
        }

        .page-title {
          display: none;
        }
      }
    }
  }
`;

export function AuthSkyLayout({ isDark, children }) {
  return (
    <AuthSkyStyled
      style={{
        backgroundImage: isDark
          ? "url(/images/login-signup/dark-cloud.webp), linear-gradient(180deg, #030721, #050b4b)"
          : "url(/images/login-signup/light-clouds.webp), linear-gradient(180deg, #B6E4FF 0%, #DEF1FF 100%)",
      }}
    >
      <div
        className="top-layer"
        style={{
          backgroundImage: isDark ? 'url("/images/login-signup/sky-stars.png")' : "none",
        }}
      >
        {children}
      </div>
    </AuthSkyStyled>
  );
}

const AuthInputWrap = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  .input-pixel-border {
    padding: 12px 16px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    background-color: #f8fafc;

    input {
      outline: none;
      border: none;
      background: none;
      padding: 0px;
      margin: 0px;
      box-shadow: none;
      flex: 1;
      color: #020617;
      font-family: "Mulish", sans-serif;
      font-size: 16px;
      font-style: normal;
      font-weight: 500;
      line-height: 150%;

      ::placeholder {
        color: #64748b;
      }
    }
  }

  .error {
    font-family: "Mulish", sans-serif;
    margin: 0px;
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 14px;
  }
`;

export function WarningIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M13 3H11V5H9V7H7V11H5V15H3V19H21V15H19V11H17V7H15V5H13V3ZM13 7V5H11V7H9V11H7V15H5V17H19V15H17V11H15V7H13ZM11 9H13V13H11V9ZM13 14H11V16H13V14Z"
        fill="#E11D48"
      />
    </svg>
  );
}

export function EyeOpenIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M8 5H16V7H8V5ZM4 9V7H8V9H4ZM2 11V9H4V11H2ZM2 13H0V11H2V13ZM4 15H2V13H4V15ZM8 17H4V15H8V17ZM16 17V19H8V17H16ZM20 15V17H16V15H20ZM22 13V15H20V13H22ZM22 11H24V13H22V11ZM20 9H22V11H20V9ZM20 9V7H16V9H20ZM15 9H9V15H15V9Z"
        fill="#94A3B8"
      />
    </svg>
  );
}

export function EyeClosedIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="24" viewBox="0 0 25 24" fill="none">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M0.5 7H2.5V9H0.5V7ZM4.5 11H2.5V9H4.5V11ZM8.5 13V11H4.5V13H2.5V15H4.5V13H8.5ZM16.5 13H8.5V15H6.5V17H8.5V15H16.5V17H18.5V15H16.5V13ZM20.5 11H16.5V13H20.5V15H22.5V13H20.5V11ZM22.5 9V11H20.5V9H22.5ZM22.5 9V7H24.5V9H22.5Z"
        fill="#94A3B8"
      />
    </svg>
  );
}

export function PixelAuthInput({
  borderColor = "94A3B8",
  placeholder = "Placeholder text",
  type = "text",
  value,
  onChange,
  name,
  error = null,
  icon = null,
  iconAction = () => {},
}) {
  const [focused, setFocused] = useState(false);
  const currentBorder = error ? "F43F5E" : focused ? "14ADFF" : borderColor;

  return (
    <AuthInputWrap>
      <PixelBoxContainer borderColor={currentBorder} className="input-pixel-border">
        <input
          name={name}
          placeholder={placeholder}
          type={type}
          value={value}
          onChange={onChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
        {icon && (
          <span onClick={iconAction} className="nes-pointer" style={{ display: "flex" }}>
            {icon}
          </span>
        )}
      </PixelBoxContainer>
      {error && (
        <p className="error" style={{ color: "#9F1239" }}>
          <WarningIcon />
          {error.message}
        </p>
      )}
    </AuthInputWrap>
  );
}

const AlertBarStyled = styled.div`
  padding: 16px;
  border-radius: 4px;
  display: flex;
  align-items: center;
  gap: 16px;

  p,
  span {
    margin: 0px;
  }

  p {
    color: ${({ theme }) => theme.colors.palette.grey["950"]};
    font-family: "Mulish", sans-serif;
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 150%;
  }
`;

export function AuthAlertBar({ type = "error", textContent }) {
  const styles =
    type === "success"
      ? { border: "#D9F99D", background: "#F7FEE7" }
      : { border: "#FECDD3", background: "#FFF1F2" };

  return (
    <AlertBarStyled
      style={{ border: `2px solid ${styles.border}`, backgroundColor: styles.background }}
      className="alert-bar"
    >
      <div className="icon">
        {type === "error" ? (
          <svg xmlns="http://www.w3.org/2000/svg" width="25" height="24" viewBox="0 0 25 24" fill="none">
            <rect width="2" height="2" transform="matrix(1 0 0 -1 11.5 9)" fill="#F43F5E" />
            <rect width="2" height="6" transform="matrix(1 0 0 -1 11.5 17)" fill="#F43F5E" />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M17.5 3H7.5V5H5.5V7H3.5V17H5.5V19H7.5V21H17.5V19H19.5V17H21.5V7H19.5V5H17.5V3ZM17.5 5V7H19.5V17H17.5V19H7.5V17H5.5V7H7.5V5H17.5Z"
              fill="#F43F5E"
            />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M18 6H20V8H18V6ZM16 10V8H18V10H16ZM14 12V10H16V12H14ZM12 14H14V12H12V14ZM10 16H12V14H10V16ZM8 16V18H10V16H8ZM6 14H8V16H6V14ZM6 14H4V12H6V14Z"
              fill="#84CC16"
            />
          </svg>
        )}
      </div>
      <p>{textContent}</p>
    </AlertBarStyled>
  );
}

export function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#EA4335"
        d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.9-5.5 3.9-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.9 1.5l2.6-2.5C16.8 3.4 14.6 2.5 12 2.5 6.8 2.5 2.5 6.8 2.5 12s4.3 9.5 9.5 9.5c5.5 0 9.1-3.8 9.1-9.2 0-.6-.1-1.1-.2-1.6H12z"
      />
    </svg>
  );
}

export function GitHubIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.5 2.87 8.32 6.84 9.67.5.1.68-.22.68-.48 0-.24-.01-.87-.01-1.71-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.48A10.27 10.27 0 0 0 22 12.26C22 6.58 17.52 2 12 2z" />
    </svg>
  );
}
