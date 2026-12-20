import { createGlobalStyle } from "styled-components";

const GlobalStyles = createGlobalStyle`
  body {
    background-color: ${(props) => props.theme.colors.background.grey.primary};
    transition: all 0.25s ease;
  }

  /* Solid backing for transparent profile photos */
  img[src*="/o/avatars%2F"],
  img[src*="googleusercontent.com/a/"],
  img[src*="googleusercontent.com/a-/"],
  img[src*="avatars.githubusercontent.com"],
  img[src*="pbs.twimg.com"] {
    background-color: ${(props) => props.theme.colors.background.grey.secondary};
  }
`;

export default GlobalStyles;
