
module.exports = async function authRoutes(fastify) {
  const { isAuthenticated } = require('../middlewares/isAuthenticated')(fastify);
  const authController = require('../controles/authController')(fastify);

  
  fastify.post('/sign-up', authController.signUp);
  fastify.post('/sign-in', authController.signIn);
  fastify.get('/me',{
    preHandler: [isAuthenticated]
  }, authController.me);
  fastify.post('/logout', authController.logout);
  fastify.post('/refresh-token', authController.refreshToken)
};
