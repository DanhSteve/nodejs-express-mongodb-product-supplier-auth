const session = require('express-session');
const MongoStore = require('connect-mongo');

const sessionConfig = (mongoConnection) => {
  return session({
    secret: process.env.SESSION_SECRET || 'secret',
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({ client: mongoConnection.getClient() }),
    cookie: {
      maxAge: 1000 * 60 * 60 * 24, // 1 day
      httpOnly: true,
    },
  });
};

module.exports = sessionConfig;