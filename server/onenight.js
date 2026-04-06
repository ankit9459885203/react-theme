// import deptendencies
require('dotenv').config();
var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
const fileupload = require('express-fileupload');
var bcrypt = require('bcryptjs');
var jwt = require('jsonwebtoken');
var cors = require('cors');
const http = require('http');
const socketIO = require('socket.io');

// route importing
var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var adminRouter = require('./routes/admin');

// express app +port
var app = express();
const PORT = process.env.PORT || 4800;

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// socket
const server = http.createServer(app);
const io = socketIO(server, {
  cors: {
    origin: "*",
  },
});

require("./socket/socket")(io);


// midddleware
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// server frontend , so backedn +front end  run on same server
const buildpath = path.resolve(__dirname, "../client/build");
app.use(express.static(buildpath));

// cookie + static files
app.use(cookieParser());
app.use('/admin', express.static(path.join(__dirname, 'public')));

// fileUpload + cors
app.use(fileupload());
app.use(cors());


//disable caching
app.use((req, res, next) => {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
  next();
});


// route handling
app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/admin', adminRouter);

app.get('*', (req, res) => {
  res.sendFile(path.join(buildpath, "index.html"));
});

// If route not found in backend → send React app
app.use(function (req, res, next) {
  next(createError(404));
});


// global error handler
app.use(function (err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};
  res.status(err.status || 500);
  res.render('error');
});


// start server
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

module.exports = app;
