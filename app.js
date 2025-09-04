const express = require("express");
const app = express();
const port = 5000;
const mongoose = require("mongoose");
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.use(express.static('public'))
var methodOverride = require('method-override')
app.use(methodOverride('_method'))
const allRoutes = require('./router/allRoutes')
const addUserRoute = require('./router/addUser')



// Auto refresh
const path = require("path");
const livereload = require("livereload");
const liveReloadServer = livereload.createServer();
liveReloadServer.watch(path.join(__dirname, 'public'));
 
 
const connectLivereload = require("connect-livereload");
const { ClientRequest } = require("http");
const { CURSOR_FLAGS } = require("mongodb");
app.use(connectLivereload());
 
liveReloadServer.server.once("connection", () => {
  setTimeout(() => {
    liveReloadServer.refresh("/");
  }, 100);
});

mongoose
  .connect(
    "mongodb+srv://mohamed:Mohamed123@myfirstcluster.oc3rdm8.mongodb.net/?retryWrites=true&w=majority&appName=myFirstCluster"
  )
  .then(() => {
    app.listen(port, () => {
      console.log(`http://localhost:${port}/`);
    });
  })
  .catch((err) => {
    console.log(err);
  });


app.use( allRoutes)
app.use("/user/add.html",addUserRoute)