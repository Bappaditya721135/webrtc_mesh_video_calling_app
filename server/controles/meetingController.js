const crypto = require('crypto');

const generateMeetingId = () => {
  return crypto.randomBytes(4).toString('hex');
};

module.exports = function meetingController(fastify) {
  const { Meeting } = fastify.models;

  const getMeetings = async (request, reply) => {
    const { id: userId } = request.user;

    const meetings = await Meeting.findAll({
      where: { userId },
      order: [['createdAt', 'DESC']],
    });

    return reply.send({ meetings });
  };

  const createMeeting = async (request, reply) => {
    const { id: userId } = request.user;
    const { meeting_name } = request.body || {};

    if (!meeting_name?.trim()) {
      return reply.code(400).send({
        message: 'Meeting name is required',
      });
    }

    let meetingId = generateMeetingId();
    let existingMeeting = await Meeting.findOne({
      where: { meeting_id: meetingId },
    });

    while (existingMeeting) {
      meetingId = generateMeetingId();
      existingMeeting = await Meeting.findOne({
        where: { meeting_id: meetingId },
      });
    }

    const meeting = await Meeting.create({
      meeting_name: meeting_name.trim(),
      meeting_id: meetingId,
      userId,
    });

    return reply.code(201).send({
      message: 'Meeting created successfully',
      meeting,
    });
  };

  return {
    getMeetings,
    createMeeting,
  };
};
