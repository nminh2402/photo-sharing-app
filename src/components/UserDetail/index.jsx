import React, { useState, useEffect } from "react";
import { Typography, Button, Paper, Box, Divider } from "@mui/material";
import { Link, useParams } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";
import "./styles.css";

function UserDetail() {
  const { userId } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchModel(`/user/${userId}`)
      .then((response) => {
        setUser(response.data);
      })
      .catch((err) => console.log(err));
  }, [userId]);

  if (!user) {
    return (
      <Typography sx={{ p: 2 }}>Đang tải dữ liệu người dùng...</Typography>
    );
  }

  return (
    <Paper elevation={3} sx={{ p: 4, m: 2 }}>
      <Typography variant="h3" gutterBottom>
        {user.first_name} {user.last_name}
      </Typography>
      <Divider sx={{ my: 2 }} />
      <Box sx={{ mb: 3 }}>
        <Typography variant="h6" color="primary">
          Nghề nghiệp:
        </Typography>
        <Typography variant="body1" sx={{ mb: 1 }}>
          {user.occupation}
        </Typography>
        <Typography variant="h6" color="primary">
          Địa điểm:
        </Typography>
        <Typography variant="body1" sx={{ mb: 1 }}>
          {user.location}
        </Typography>
        <Typography variant="h6" color="primary">
          Giới thiệu:
        </Typography>
        <Typography variant="body1" sx={{ fontStyle: "italic" }}>
          {user.description}
        </Typography>
      </Box>
      <Button variant="contained" component={Link} to={`/photos/${userId}`}>
        XEM ẢNH CỦA {user.first_name.toUpperCase()}
      </Button>
    </Paper>
  );
}

export default UserDetail;
