import React, { useEffect, useState } from "react";
import styled from "styled-components";

const CodedexBotWrap = styled.div`
  img {
    width: 102px;
    height: 102px;
  }
`;

const LumiWrap = styled.div`
  position: relative;
  width: 84px;
  height: 84px;

  img {
    position: absolute;
    width: 192%;
    height: 192%;
    left: -44%;
    top: -58%;
    max-width: none;
  }
`;

const LUMI_IDLE_OPTIONS = [
  "/images/lumi/lumi-idle.webp",
  "/images/lumi/lumi-levitate.webp",
];

const LUMI_STATES = {
  default: "/images/lumi/lumi-idle.webp",
  idle: "/images/lumi/lumi-idle.webp",
};

export default function BotAvatar({
  alt,
  avatarType = "codedex",
  state = "default",
  ...rest
}) {
  const [idleSrc, setIdleSrc] = useState(LUMI_IDLE_OPTIONS[0]);

  useEffect(() => {
    setIdleSrc(
      LUMI_IDLE_OPTIONS[Math.floor(Math.random() * LUMI_IDLE_OPTIONS.length)]
    );
  }, []);

  if (avatarType === "lumi") {
    const src = state === "idle" ? idleSrc : LUMI_STATES[state] || idleSrc;
    return (
      <LumiWrap className="computer-image">
        <img src={src} alt={alt ?? "Lumi"} {...rest} />
      </LumiWrap>
    );
  }

  return (
    <CodedexBotWrap className="computer-image">
      <img
        src="/images/lumi/lumi-idle.webp"
        alt={alt ?? "Codédex Bot Logo"}
        {...rest}
      />
    </CodedexBotWrap>
  );
}
