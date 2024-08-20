import MNBackButton from "../../../components/MNBackButton/MNBackButton";

const NotFound = () => {
  return (
    <div className="page-404">
      <MNBackButton label="Back" />
      <div className="mn-font-xl primary">404: Page Not Found</div>
    </div>
  );
};

export default NotFound;
