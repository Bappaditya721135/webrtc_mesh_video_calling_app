

module.exports = function (fastify) {
    const { verifyAccessToken } = require("../utils/jwtTokenHelpers")(fastify);


    // isAuthenticated middleware 
    async function isAuthenticated(request, reply) {
        const token = request.cookies?.access_token;

        if (!token) {
            return reply.code(401).send({
                message: 'No Token found'
            })
        }

        const { value: accessToken, valid } = request.unsignCookie(token);

        if (!valid || !accessToken) {
            reply.clearCookie('access_token', { path: '/' });

            return reply.code(401).send({
                message: 'Invalid token',
            });
        }

        try {
            const decoded = verifyAccessToken(accessToken);
            request.user = decoded;
        } catch (error) {
            reply.clearCookie('access_token', { path: '/' });
            return reply.code(401).send({
                message: "Invalid Token or Expired Token"
            })
        }

    }


    return {
        isAuthenticated
    }
}