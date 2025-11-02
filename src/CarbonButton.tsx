import { Button } from "@carbon/react";
import { Add } from "@carbon/icons-react";

const CarbonButton = () => {
  return (
    <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
      <Button>Button</Button>

      <Button renderIcon={Add}>Button with Add Icon</Button>

      <Button kind="secondary" size="lg">
        Large Secondary
      </Button>

      <Button kind="tertiary" size="sm">
        Small Tertiary
      </Button>
    </div>
  );
};
export default CarbonButton;
