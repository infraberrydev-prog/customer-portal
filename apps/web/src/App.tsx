import { IonApp, IonRouterOutlet, setupIonicReact } from "@ionic/react";
import * as pjson from "../package.json";
import RouterQuery from "./routes/RouterQuery";
import relativeTime from "dayjs/plugin/relativeTime";
import dayjs from "dayjs";

/* Core CSS required for Ionic components to work properly */
import "@ionic/react/css/core.css";

/* Basic CSS for apps built with Ionic */
import "@ionic/react/css/normalize.css";
import "@ionic/react/css/structure.css";
import "@ionic/react/css/typography.css";

/* Optional CSS utils that can be commented out */
import "@ionic/react/css/padding.css";
import "@ionic/react/css/float-elements.css";
import "@ionic/react/css/text-alignment.css";
import "@ionic/react/css/text-transformation.css";
import "@ionic/react/css/flex-utils.css";
import "@ionic/react/css/display.css";

import "./App.scss";
import MNToastMessage from "./components/MNToastMessage/MNToastMessage";
/**
 * Ionic Dark Mode
 * -----------------------------------------------------
 * For more info, please see:
 * https://ionicframework.com/docs/theming/dark-mode
 */

/* import '@ionic/react/css/palettes/dark.always.css'; */
/* import '@ionic/react/css/palettes/dark.class.css'; */
// import "@ionic/react/css/palettes/dark.system.css";

setupIonicReact();

// initialize google analytics here: useMNGoogleAnalytics.tsx hooks for intructions
const appEnv = import.meta.env.VITE_APP_MODE;

const App: React.FC = () => {
  // Info: Plugins for dayjs
  // RelativeTime adds .from .to .fromNow .toNow APIs to formats date to relative time strings (e.g. 3 hours ago).
  // https://day.js.org/docs/en/plugin/relative-time
  dayjs.extend(relativeTime);

  console.log("Env | Version --- ", appEnv, pjson.version);
  return (
    <IonApp>
      <IonRouterOutlet>
        <RouterQuery />
      </IonRouterOutlet>
      <MNToastMessage />
    </IonApp>
  );
};

export default App;
