import React, { useEffect, useRef, useState } from "react";
import styled, { keyframes } from "styled-components";
import parse from "html-react-parser";
import { useInView } from "react-intersection-observer";
import {
  useSelector,
  selectIsCutsceneAudioMute,
  selectMuteAllSounds,
} from "../../store/AppStoreContext";

const blink = keyframes`
  0% { opacity: 0; }
  50% { opacity: 1; }
  100% { opacity: 0; }
`;

const TypewriterRoot = styled.h1`
  display: inline-block;
  margin: 0;
`;

const TypewriterSpan = styled.span`
  color: ${(props) => (props.lightTextOnly ? "#fff" : props.theme.colors.text1)};
`;

const CursorSpan = styled.span`
  animation: ${blink} 1s infinite;
`;

export default function Typewriter({
  text = "",
  setAction = () => {},
  playInViewOnly = false,
  typingSpeed = 80,
  disableCursor = false,
  playSound = false,
  lightTextOnly = false,
  ...rest
}) {
  const [ref, inView] = useInView({ threshold: 1 });
  const cutsceneMuted = useSelector(selectIsCutsceneAudioMute);
  const muteAll = useSelector(selectMuteAllSounds);
  const isMuted = cutsceneMuted || muteAll;
  const [displayed, setDisplayed] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const audioRef = useRef(null);

  useEffect(() => {
    if (playSound && !audioRef.current && typeof Audio !== "undefined") {
      audioRef.current = new Audio("/audio/typing-sound.mp3");
    }
  }, [playSound]);

  useEffect(() => {
    if (audioRef.current && playSound) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted, playSound]);

  useEffect(() => {
    if ((!inView && playInViewOnly) || (playSound && !audioRef.current)) return;

    if (playSound && audioRef.current) {
      audioRef.current.play?.().catch(() => {});
      audioRef.current.muted = isMuted;
    }

    const chars = Array.from(text);
    const interval = setInterval(() => {
      setDisplayed((prev) => {
        const len = Array.from(prev).length;
        if (len >= chars.length) {
          clearInterval(interval);
          setTimeout(() => setShowCursor(false), 3000);
          setAction();
          if (playSound && audioRef.current) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
          }
          return prev;
        }
        return prev + chars[len];
      });
    }, typingSpeed);

    return () => {
      clearInterval(interval);
      if (playSound && audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    };
  }, [setAction, text, inView, playInViewOnly, typingSpeed, playSound, isMuted]);

  return (
    <TypewriterRoot className="python-typewriter" ref={ref} {...rest}>
      <TypewriterSpan lightTextOnly={lightTextOnly}>{parse(displayed)}</TypewriterSpan>
      {!disableCursor && (
        <>
          {" "}
          {showCursor && <CursorSpan className="python-typewriter-cursor">|</CursorSpan>}
        </>
      )}
    </TypewriterRoot>
  );
}
