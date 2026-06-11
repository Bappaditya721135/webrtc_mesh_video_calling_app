module.exports = async function meetingRoutes(fastify) {
  const { isAuthenticated } = require('../middlewares/isAuthenticated')(fastify);
  const meetingController = require('../controles/meetingController')(fastify);

  fastify.get('/', {
    preHandler: [isAuthenticated],
  }, meetingController.getMeetings);

  fastify.post('/', {
    preHandler: [isAuthenticated],
  }, meetingController.createMeeting);
};
