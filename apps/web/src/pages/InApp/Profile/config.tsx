import philHealthIdFront from "assets/genericPNG/phil-health-id-front.png";
import philHealthIdBack from "assets/genericPNG/phil-health-id-back.png";
import philHealthLogo from "assets/genericPNG/phil-health-logo.png";
import philSysPng from "assets/genericPNG/philSys.png";

export const PROFILE_VERIFIED_ID = [
  {
    image: philHealthIdFront,
    title: "Philhealth ID Front",
  },
  {
    image: philHealthIdBack,
    title: "Philhealth ID Back",
  },
];

export const getIdUrlByType = (type: string): string | null => {
  const urlMapping: Record<string, string> = {
    PHI: philHealthLogo,
    S: "", // SSS
    NI: philSysPng, // National ID
    G: "", // GSIS
    H: "", // HMO
    PI: "", // Pagibig
    // Add more type mappings as needed
  };

  return urlMapping[type] || null;
};
