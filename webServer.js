const express = require("express");
const app = express();
const port = 3000;

const models =
  require("./src/modelData/models.js").default ||
  require("./src/modelData/models.js");

// 1. API Test
app.get("/test/info", (req, res) => {
  res.status(200).send(models.schemaInfo());
});

// 2. API lấy danh sách user
app.get("/user/list", (req, res) => {
  res.status(200).send(models.userListModel());
});

// 3. API lấy thông tin chi tiết 1 user
app.get("/user/:id", (req, res) => {
  const id = req.params.id;
  const user = models.userModel(id);
  if (!user) {
    res.status(400).send("Not found");
    return;
  }
  res.status(200).send(user);
});

// 4. API lấy ảnh của user
app.get("/photosOfUser/:id", (req, res) => {
  const id = req.params.id;
  const photos = models.photoOfUserModel(id);
  if (!photos) {
    res.status(400).send("Not found");
    return;
  }
  res.status(200).send(photos);
});

app.listen(port, () => {
  console.log(`Server đang chạy tại http://localhost:${port}`);
  console.log(`Thử truy cập http://localhost:${port}/user/list để kiểm tra!`);
});
