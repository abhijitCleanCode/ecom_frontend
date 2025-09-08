import { LoaderButtonAction } from ".";
import { Button } from "./ui/button";

const SubmitButton = ({ isLoading, className, children }) => {
  return (
    <Button
      type="submit"
      disabled={isLoading}
      className={className ?? "shad-primary-btn w-full"}
    >
      {isLoading ? <LoaderButtonAction /> : children}
    </Button>
  );
};

export default SubmitButton;
