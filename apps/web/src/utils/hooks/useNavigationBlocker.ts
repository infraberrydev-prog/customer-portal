import { useBlocker } from "react-router-dom";

export const useNavigationBlocker = (shouldBlock: boolean) => {
  const blocker = useBlocker(() => shouldBlock);

  return {
    // checker if the router is blocked or unblocked
    isBlocked: blocker.state === "blocked",
    // When in a blocked state, you may call blocker.proceed() to proceed to the blocked location.
    proceed: blocker.proceed,
    // When in a blocked state, you may call blocker.reset() to return the blocker back to an unblocked state and leave the user at the current location.
    reset: blocker.reset,
  };
};