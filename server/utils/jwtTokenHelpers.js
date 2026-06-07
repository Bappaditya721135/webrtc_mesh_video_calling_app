module.exports = function (fastify) {

  const accessTokenExpires = process.env.ACCESS_TOKEN_EXPIRES_IN_MIN ? `${process.env.ACCESS_TOKEN_EXPIRES_IN_MIN}m` : '15m';
  const refreshTokenExpires = process.env.REFRESH_TOKEN_EXPIRES_IN_DAYS ? `${process.env.REFRESH_TOKEN_EXPIRES_IN_DAYS}d` : '7d';

  const generateAccessToken = (user) => {
    return fastify.jwt.sign(
      {
        id: user.id,
        email: user.email,
      },
      {
        expiresIn: accessTokenExpires,
      }
    );
  };

  const generateRefreshToken = (user) => {
    return fastify.jwt.sign(
      {
        id: user.id,
      },
      {
        secret: process.env.REFRESH_TOKEN_SECRET,
        expiresIn: refreshTokenExpires
      }
    );
  };

  const verifyAccessToken = (token) => {
    try {
      return fastify.jwt.verify(token);
    } catch (error) {
      return error;
    }
  };

  const verifyRefreshToken = (token) => {
    try {
      return fastify.jwt.verify(token, {
        secret: process.env.REFRESH_TOKEN_SECRET,
      });
    } catch (error) {
      return error;
    }
  };

  return {
    generateAccessToken,
    generateRefreshToken,
    verifyAccessToken,
    verifyRefreshToken,
  };
};