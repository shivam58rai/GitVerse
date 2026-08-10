require("dotenv").config();

const express = require("express");
const cors = require("cors");

const http = require("http");

const { Server } =require("socket.io");

const connectDB =require("./config/db");

const app = express();

connectDB();

const authRoutes =require("./routes/auth.routes");
const repoRoutes =require("./routes/repo.routes");
const starRoutes =require("./routes/star.routes");
const userRoutes =require("./routes/user.routes");
const notificationRoutes =require("./routes/notification.routes");
const activityRoutes =require("./routes/activity.routes");
const issueRoutes =require("./routes/issue.routes");
const commitRoutes =
require(
"./routes/commit.routes"
);
const branchRoutes =
require(
"./routes/branch.routes"
);
const gitRoutes =
require(
"./routes/git.routes"
);
app.use(cors());

app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/repos",repoRoutes);
app.use("/api/star",starRoutes);
app.use("/api/users",userRoutes);
app.use("/api/notifications",notificationRoutes);
app.use("/api/activity",activityRoutes);
app.use("/api/issues",issueRoutes);
app.use(
"/api/commits",
commitRoutes
);

app.use(
"/api/branches",
branchRoutes
);
app.use(
"/api/git",
gitRoutes
);
const server =http.createServer(app);

const io =new Server(server, {
    cors: {
      origin: "*",
    },
  });

app.set("io", io);

io.on(
  "connection",
  (socket) => {
    console.log(
      "User Connected"
    );

    socket.on(
      "join",
      (userId) => {
        socket.join(userId);
      }
    );

    socket.on(
      "disconnect",
      () => {
        console.log(
          "Disconnected"
        );
      }
    );
  }
);

server.listen(
  process.env.PORT || 5000,
  () => {
    console.log(
      "Server Running"
    );
  }
);