const fastify = require('fastify')({
  logger: true,
});
const cookie = require('@fastify/cookie');
const authRoutes = require('./routes/authRoutes');
const meetingRoutes = require('./routes/meetingRoutes');
const { sequelize } = require('./models');
const dotenv = require('dotenv');
dotenv.config();


// plugins 
fastify.register(require("./plugins/models"));
fastify.register(require('@fastify/jwt'), {
  secret: process.env.JWT_ACCESS_TOKEN_SECRECT
})
fastify.register(cookie, {
  secret: process.env.COOKIE_SECRET || 'change-this-secret',
});



fastify.get('/', async function rootHandler() {
  return {
    message: 'Fastify server is running',
  };
});

fastify.register(authRoutes, {
  prefix: '/api/auth',
});

fastify.register(meetingRoutes, {
  prefix: '/api/meetings',
});

const start = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    console.log("database connected successfully");

    await fastify.listen({
      port: Number(process.env.PORT) || 3000,
      host: '0.0.0.0',
    });
  } catch (error) {
    fastify.log.error(error);
    process.exit(1);
  }
};

start();
