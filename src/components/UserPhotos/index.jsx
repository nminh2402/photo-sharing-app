import React, { useState, useEffect } from "react";
import {
  Typography,
  Card,
  CardHeader,
  CardMedia,
  CardContent,
  Divider,
  Box,
} from "@mui/material";
import { Link, useParams } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";
import "./styles.css";

function UserPhotos() {
  const { userId } = useParams();
  const [photos, setPhotos] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchModel(`/photosOfUser/${userId}`).then((res) => setPhotos(res.data));
    fetchModel(`/user/${userId}`).then((res) => setUser(res.data));
  }, [userId]);

  if (!photos || !user) {
    return <Typography sx={{ p: 2 }}>Đang tải ảnh...</Typography>;
  }

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h4" sx={{ mb: 3 }}>
        Photos of {user.first_name} {user.last_name}
      </Typography>
      {photos.map((photo) => (
        <Card key={photo._id} sx={{ mb: 4 }}>
          <CardHeader
            title={`Posted on: ${new Date(photo.date_time).toLocaleString()}`}
          />
          <CardMedia
            component="img"
            image={`/images/${photo.file_name}`}
            alt="User post"
            sx={{ width: "100%", height: "auto" }}
          />
          <CardContent>
            <Typography variant="h6">Comments</Typography>
            <Divider sx={{ my: 1 }} />
            {photo.comments &&
              photo.comments.map((c) => (
                <Box key={c._id} sx={{ mb: 2 }}>
                  <Typography variant="subtitle2">
                    <Link
                      to={`/users/${c.user._id}`}
                      style={{
                        fontWeight: "bold",
                        textDecoration: "none",
                        color: "#1976d2",
                      }}
                    >
                      {c.user.first_name} {c.user.last_name}
                    </Link>
                    <span style={{ color: "gray", marginLeft: "8px" }}>
                      {new Date(c.date_time).toLocaleString()}
                    </span>
                  </Typography>
                  <Typography variant="body2">{c.comment}</Typography>
                </Box>
              ))}
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}

export default UserPhotos;
