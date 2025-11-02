import { Button as CarbonButton } from "@carbon/react";
import { Add as CarbonAdd, Edit as CarbonEdit } from "@carbon/icons-react";
import {
  Button as MuiButton,
  IconButton,
  Stack,
  Box,
  Typography,
  Alert,
  Paper,
} from "@mui/material";
import { Add, Edit, Visibility, VisibilityOff } from "@mui/icons-material";
import { useState } from "react";

const AccessibilityComparison = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <Box sx={{ p: 3 }}>
      {/* Focus Management */}
      <Paper elevation={1} sx={{ p: 2, mb: 3 }}>
        <Typography variant="h5" gutterBottom>
          1. Focus Management & Keyboard Navigation
        </Typography>

        <Typography variant="h6" sx={{ mt: 2, mb: 1 }}>
          Carbon Design System:
        </Typography>
        <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
          <CarbonButton>Focus me (Tab)</CarbonButton>
          <CarbonButton kind="secondary">Then me</CarbonButton>
          <CarbonButton kind="tertiary">Finally me</CarbonButton>
        </Stack>

        <Typography variant="h6" sx={{ mt: 2, mb: 1 }}>
          Material UI:
        </Typography>
        <Stack direction="row" spacing={2}>
          <MuiButton variant="contained">Focus me (Tab)</MuiButton>
          <MuiButton variant="outlined">Then me</MuiButton>
          <MuiButton variant="text">Finally me</MuiButton>
        </Stack>

        <Alert severity="info" sx={{ mt: 2 }}>
          <strong>Both libraries:</strong> Provide excellent keyboard navigation
          with Tab/Shift+Tab and Space/Enter activation. Focus indicators are
          clearly visible and follow WCAG guidelines.
        </Alert>
      </Paper>

      {/* ARIA Labels and Roles */}
      <Paper elevation={1} sx={{ p: 2, mb: 3 }}>
        <Typography variant="h5" gutterBottom>
          2. ARIA Labels & Semantic Markup
        </Typography>

        <Typography variant="h6" sx={{ mt: 2, mb: 1 }}>
          Carbon - Icon Buttons with ARIA:
        </Typography>
        <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
          <CarbonButton
            renderIcon={CarbonAdd}
            iconDescription="Add new item"
            kind="primary"
          >
            Add Item
          </CarbonButton>
          <CarbonButton
            renderIcon={CarbonEdit}
            iconDescription="Edit current item"
            kind="secondary"
            hasIconOnly
          />
        </Stack>

        <Typography variant="h6" sx={{ mt: 2, mb: 1 }}>
          Material UI - Icon Buttons with ARIA:
        </Typography>
        <Stack direction="row" spacing={2}>
          <MuiButton
            variant="contained"
            startIcon={<Add />}
            aria-label="Add new item"
          >
            Add Item
          </MuiButton>
          <IconButton
            color="primary"
            aria-label="edit current item"
            size="large"
          >
            <Edit />
          </IconButton>
        </Stack>

        <Alert severity="success" sx={{ mt: 2 }}>
          <strong>Both excellent:</strong> Carbon uses{" "}
          <code>iconDescription</code>, Material UI uses <code>aria-label</code>
          . Both generate proper ARIA attributes automatically.
        </Alert>
      </Paper>

      {/* Color Contrast & Visual States */}
      <Paper elevation={1} sx={{ p: 2, mb: 3 }}>
        <Typography variant="h5" gutterBottom>
          3. Color Contrast & Visual States
        </Typography>

        <Typography variant="h6" sx={{ mt: 2, mb: 1 }}>
          Carbon - High Contrast Compliance:
        </Typography>
        <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
          <CarbonButton>Normal (4.5:1+)</CarbonButton>
          <CarbonButton kind="danger">Danger (4.5:1+)</CarbonButton>
          <CarbonButton disabled>Disabled (3:1+)</CarbonButton>
        </Stack>

        <Typography variant="h6" sx={{ mt: 2, mb: 1 }}>
          Material UI - High Contrast Compliance:
        </Typography>
        <Stack direction="row" spacing={2}>
          <MuiButton variant="contained">Normal (4.5:1+)</MuiButton>
          <MuiButton variant="contained" color="error">
            Error (4.5:1+)
          </MuiButton>
          <MuiButton variant="contained" disabled>
            Disabled (3:1+)
          </MuiButton>
        </Stack>

        <Alert severity="info" sx={{ mt: 2 }}>
          <strong>Both compliant:</strong> Both libraries meet WCAG AA contrast
          ratios (4.5:1 for normal text, 3:1 for disabled states). Carbon
          emphasizes enterprise accessibility, Material UI follows Material
          Design accessibility guidelines.
        </Alert>
      </Paper>

      {/* Screen Reader Support */}
      <Paper elevation={1} sx={{ p: 2, mb: 3 }}>
        <Typography variant="h5" gutterBottom>
          4. Screen Reader & Assistive Technology Support
        </Typography>

        <Typography variant="h6" sx={{ mt: 2, mb: 1 }}>
          Toggle Button Example:
        </Typography>
        <Stack direction="row" spacing={2} alignItems="center">
          <MuiButton
            variant="outlined"
            onClick={() => setShowPassword(!showPassword)}
            startIcon={showPassword ? <VisibilityOff /> : <Visibility />}
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
          >
            {showPassword ? "Hide" : "Show"} Password
          </MuiButton>

          <Typography variant="body2">
            Status: {showPassword ? "Password Visible" : "Password Hidden"}
          </Typography>
        </Stack>

        <Alert severity="success" sx={{ mt: 2 }}>
          <strong>Screen Reader Excellence:</strong>
          <ul style={{ margin: "8px 0", paddingLeft: "20px" }}>
            <li>
              <strong>Carbon:</strong> Uses IBM's accessibility research,
              excellent with JAWS, NVDA, VoiceOver
            </li>
            <li>
              <strong>Material UI:</strong> Google's accessibility team input,
              optimized for all major screen readers
            </li>
            <li>
              <strong>Both:</strong> Provide live region updates, proper role
              attributes, and state announcements
            </li>
          </ul>
        </Alert>
      </Paper>

      {/* Motion & Animation */}
      <Paper elevation={1} sx={{ p: 2, mb: 3 }}>
        <Typography variant="h5" gutterBottom>
          5. Motion & Animation Accessibility
        </Typography>

        <Typography variant="body1" gutterBottom>
          Both libraries respect <code>prefers-reduced-motion</code> media
          query:
        </Typography>

        <Stack direction="row" spacing={2}>
          <CarbonButton>Carbon (respects motion preferences)</CarbonButton>
          <MuiButton variant="contained">
            Material UI (respects motion preferences)
          </MuiButton>
        </Stack>

        <Alert severity="info" sx={{ mt: 2 }}>
          <strong>Motion Sensitivity:</strong> Both libraries automatically
          reduce animations when users have
          <code>prefers-reduced-motion: reduce</code> set in their system
          preferences.
        </Alert>
      </Paper>

      {/* Summary Scorecard */}
      {/* <Paper
        elevation={2}
        sx={{ p: 3, bgcolor: "primary.main", color: "primary.contrastText" }}
      >
        <Typography variant="h5" gutterBottom>
          📊 Accessibility Scorecard
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 2,
            mt: 2,
          }}
        >
          <Box>
            <Typography variant="h6">Feature</Typography>
          </Box>
          <Box>
            <Typography variant="h6">Carbon Design System</Typography>
          </Box>
          <Box>
            <Typography variant="h6">Material UI</Typography>
          </Box>

          <Typography>Keyboard Navigation</Typography>
          <Typography>⭐⭐⭐⭐⭐ Excellent</Typography>
          <Typography>⭐⭐⭐⭐⭐ Excellent</Typography>

          <Typography>Screen Reader Support</Typography>
          <Typography>⭐⭐⭐⭐⭐ Enterprise-grade</Typography>
          <Typography>⭐⭐⭐⭐⭐ Google-optimized</Typography>

          <Typography>Color Contrast</Typography>
          <Typography>⭐⭐⭐⭐⭐ WCAG AAA ready</Typography>
          <Typography>⭐⭐⭐⭐ WCAG AA compliant</Typography>

          <Typography>Focus Management</Typography>
          <Typography>⭐⭐⭐⭐⭐ Excellent</Typography>
          <Typography>⭐⭐⭐⭐⭐ Excellent</Typography>

          <Typography>Documentation</Typography>
          <Typography>⭐⭐⭐⭐⭐ Comprehensive</Typography>
          <Typography>⭐⭐⭐⭐ Good with examples</Typography>
        </Box>
      </Paper> */}
    </Box>
  );
};

export default AccessibilityComparison;
