import React from "react";
import { AppBar, Toolbar, Typography } from "@mui/material";
import { useLocation } from "react-router-dom";
import models from "../../modelData/models";
import "./styles.css";

function TopBar() {
  const location = useLocation();
  const path = location.pathname;

  let contextText = "";

  if (path.startsWith("/users/")) {
    const userId = path.split("/")[2];
    const user = models.userModel(userId);
    if (user) contextText = `Details of ${user.first_name} ${user.last_name}`;
  } else if (path.startsWith("/photos/")) {
    const userId = path.split("/")[2];
    const user = models.userModel(userId);
    if (user) contextText = `Photos of ${user.first_name} ${user.last_name}`;
  }

  return (
    <AppBar position="absolute">
      <Toolbar>
        <Typography variant="h6" color="inherit" sx={{ flexGrow: 1 }}>
          [Nhật Minh-B23DCVT274]
        </Typography>
        <Typography variant="h6" color="inherit">
          {contextText}
        </Typography>
      </Toolbar>
    </AppBar>
  );
}

export default TopBar;
