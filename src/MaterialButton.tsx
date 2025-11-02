import { Button, IconButton, Fab, Stack, Box } from "@mui/material";
import { Add, Delete, Edit, Favorite, Send } from "@mui/icons-material";

const MaterialButton = () => {
  return (
    <Box>
      <Stack spacing={2} direction="row" sx={{ mb: 2 }}>
        <Button variant="contained">Primary</Button>
        <Button variant="outlined">Secondary</Button>
        <Button variant="text">Text</Button>
        <Button variant="contained" color="error">
          Error
        </Button>
        <Button variant="contained" color="success">
          Success
        </Button>
      </Stack>

      <Stack spacing={2} direction="row" sx={{ mb: 2 }}>
        <Button variant="contained" startIcon={<Send />}>
          Send
        </Button>
        <Button variant="outlined" endIcon={<Add />}>
          Add Item
        </Button>
        <Button variant="contained" disabled>
          Disabled
        </Button>
      </Stack>

      <Stack spacing={2} direction="row" alignItems="center">
        <IconButton color="primary" aria-label="edit">
          <Edit />
        </IconButton>
        <IconButton color="error" aria-label="delete">
          <Delete />
        </IconButton>
        <Fab color="primary" aria-label="add" size="small">
          <Add />
        </Fab>
        <Fab color="secondary" aria-label="like">
          <Favorite />
        </Fab>
      </Stack>
    </Box>
  );
};

export default MaterialButton;
