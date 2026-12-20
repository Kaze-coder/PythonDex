import { useEffect } from "react";
import Head from "next/head";
import { ThemeProvider } from "styled-components";
import AOS from "aos";
import "aos/dist/aos.css";
import "../styles/globals.css";
import "../styles/prism.css";
import { lightTheme, darkTheme } from "../styles/theme";
import GlobalStyles from "../styles/GlobalStyles";
import {
  AppStoreProvider,
  useSelector,
  selectColorMode,
  selectModal,
} from "../store/AppStoreContext";
import { GlobalTooltipProvider } from "../components/ui/GlobalTooltipProvider";
import SearchDrawer from "../components/layout/SearchDrawer";
import CourseCutsceneModal from "../components/python/CourseCutsceneModal";
import Toast from "../components/ui/Toast";
import OverlayNotification from "../components/ui/OverlayNotification";

function ThemedApp({ Component, pageProps }) {
  const colorMode = useSelector(selectColorMode);
  const modal = useSelector(selectModal);
  const activeTheme = colorMode === "light" ? lightTheme : darkTheme;

  useEffect(() => {
    AOS.init({
      mirror: false,
      disable: "mobile",
      once: true,
    });
  }, []);

  return (
    <ThemeProvider theme={{ ...activeTheme, lightTheme, darkTheme }}>
      <GlobalStyles />
      <GlobalTooltipProvider>
        <Component {...pageProps} />
        {modal?.type === "searchDrawer" && modal?.status === "show" && <SearchDrawer />}
        <CourseCutsceneModal />
        <Toast />
        <OverlayNotification />
      </GlobalTooltipProvider>
    </ThemeProvider>
  );
}

export default function MyApp(props) {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Learn Python - For Beginners</title>
      </Head>
      <AppStoreProvider>
        <ThemedApp {...props} />
      </AppStoreProvider>
    </>
  );
}
