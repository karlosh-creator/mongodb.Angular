var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var cors = require('cors'); // Mantido aqui no topo com os outros imports

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var livrosRouter = require('./routes/livros');

var app = express();

// --- CONFIGURAÇÕES DE MIDDLEWARE ---

// 1. CORS: Deve vir antes das rotas para liberar o acesso ao Angular
app.use(cors()); 

// 2. Parsers e Logger
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// view engine setup (se você for usar as views do Express)
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// --- DEFINIÇÃO DAS ROTAS ---

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/livros', livrosRouter); // Rota principal que o seu ControleLivros.ts acessa

// --- TRATAMENTO DE ERROS ---

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;