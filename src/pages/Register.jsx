import React from "react";
import { Box, TextField, Button, Typography, Paper } from "@mui/material";

const Register = () => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        bgcolor: "#f9f9f9",
      }}
    >
      <Paper elevation={3} sx={{ p: 4, width: 350, textAlign: "center" }}>
        <Typography variant="h5" mb={3} fontWeight="bold">
          Register
        </Typography>
        <TextField fullWidth label="Full Name" variant="outlined" margin="normal" />
        <TextField fullWidth label="Email" variant="outlined" margin="normal" />
        <TextField fullWidth label="Password" type="password" variant="outlined" margin="normal" />
        <Button variant="contained" color="primary" fullWidth sx={{ mt: 2 }}>
          Register
        </Button>
      </Paper>
    </Box>
  );
};

export default Register;
