import "./App.css";
import "@carbon/styles/css/styles.css";
import { Button, Theme } from "@carbon/react";
import CarbonButton from "./CarbonButton";
import MaterialButton from "./MaterialButton";
import AccessibilityComparison from "./AccessibilityComparison";

function App() {
  console.log("App rendering - Carbon Design System loaded successfully");

  return (
    <Theme theme="white">
      <div
        style={{
          padding: "2rem",
          backgroundColor: "white",
          color: "black",
          minHeight: "100vh",
        }}
      >
        <h1>Carbon vs Material UI - Button Test</h1>

        <div style={{ margin: "2rem 0" }}>
          <h3>HTML Button:</h3>
          <button
            onClick={() => alert("HTML button works!")}
            style={{
              padding: "10px 20px",
              fontSize: "16px",
              backgroundColor: "lightgray",
              border: "1px solid black",
              marginRight: "1rem",
            }}
          >
            HTML Button
          </button>
        </div>

        <div style={{ margin: "2rem 0" }}>
          <h3>🌿 Carbon Buttons:</h3>
          <div
            style={{
              display: "flex",
              gap: "1rem",
              flexWrap: "wrap",
              marginBottom: "1rem",
            }}
          >
            <Button onClick={() => alert("Carbon Primary!")}>
              Carbon Primary
            </Button>
            <Button kind="secondary" onClick={() => alert("Carbon Secondary!")}>
              Carbon Secondary
            </Button>
            <Button kind="tertiary" onClick={() => alert("Carbon Tertiary!")}>
              Carbon Tertiary
            </Button>
          </div>
          <div style={{ marginTop: "1rem" }}>
            <h4>Carbon Button Examples with Icons:</h4>
            <CarbonButton />
          </div>
        </div>

        <div style={{ margin: "2rem 0" }}>
          <h3>Material UI Buttons:</h3>
          <MaterialButton />
        </div>

        <hr style={{ border: "1px solid #e0e0e0", margin: "2rem 0" }} />

        <AccessibilityComparison />

        <div
          style={{
            marginTop: "2rem",
            padding: "1rem",
            backgroundColor: "#e8f5e8",
            border: "2px solid green",
          }}
        >
          <h3>Summary:</h3>
          <p>
            <strong>Try:</strong> Tab to navigate, Space/Enter to activate
            buttons throughout this page
          </p>
          <p style={{ color: "green", fontWeight: "bold" }}>
            ✅ Both Carbon and Material UI provide excellent keyboard
            accessibility
          </p>
        </div>
      </div>
    </Theme>
  );
}
export default App;
