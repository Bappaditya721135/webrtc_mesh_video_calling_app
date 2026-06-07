const bcrypt = require('bcryptjs');

const COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: 'lax',
  path: '/',
  signed: true,
};

const accessTokenExpires =
  Number(process.env.ACCESS_TOKEN_EXPIRES_IN_MIN) * 60;

const refreshTokenExpires =
  Number(process.env.REFRESH_TOKEN_EXPIRES_IN_DAYS) * 24 * 60 * 60;

const sanitizeUser = (user) => {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
  };
};

module.exports = function authController(fastify) {
  const {
    generateAccessToken,
    generateRefreshToken,
  } = require('../utils/jwtTokenHelpers')(fastify);

  const { User } = fastify.models;

  const signUp = async (request, reply) => {
    const { name, email, password } = request.body || {};

    if (!name || !email || !password) {
      return reply.code(400).send({
        message: 'Name, email, and password are required',
      });
    }

    const existingUser = await User.unscoped().findOne({
      where: { email },
    });

    if (existingUser) {
      return reply.code(409).send({
        message: 'User already exists',
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    // store refresh token in db
    user.refreshToken = refreshToken;
    await user.save();

    reply.setCookie('access_token', accessToken, {
      ...COOKIE_OPTIONS,
      maxAge: accessTokenExpires,
    });

    reply.setCookie('refresh_token', refreshToken, {
      ...COOKIE_OPTIONS,
      maxAge: refreshTokenExpires,
    });

    return reply.code(201).send({
      message: 'User registration successful',
      user: sanitizeUser(user),
    });
  };

  const signIn = async (request, reply) => {
    const { email, password } = request.body || {};

    if (!email || !password) {
      return reply.code(400).send({
        message: 'Email and password are required',
      });
    }

    const user = await User.scope('withPassword').findOne({
      where: { email },
    });

    if (!user) {
      return reply.code(401).send({
        message: 'Invalid credentials',
      });
    }

    const passwordMatches = await bcrypt.compare(password, user.password);

    if (!passwordMatches) {
      return reply.code(401).send({
        message: 'Invalid credentials',
      });
    }

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    // store refresh token in db
    user.refreshToken = refreshToken;
    await user.save();

    reply.setCookie('access_token', accessToken, {
      ...COOKIE_OPTIONS,
      maxAge: accessTokenExpires,
    });

    reply.setCookie('refresh_token', refreshToken, {
      ...COOKIE_OPTIONS,
      maxAge: refreshTokenExpires,
    });

    return reply.send({
      message: 'Login successful',
      user: sanitizeUser(user),
    });
  };

  const me = async (request, reply) => {
    const { id: userId }  = request.user;

    try {

      const user = await User.findByPk(userId);

      if (!user) {
        reply.clearCookie('access_token', { path: '/' });

        return reply.code(401).send({
          message: 'User not found',
        });
      }

      return reply.send({
        user: sanitizeUser(user),
      });
    } catch (error) {
      reply.clearCookie('access_token', { path: '/' });

      return reply.code(401).send({
        message: error.message || "Something went wrong"
      });
    }
  };

  const logout = async (request, reply) => {
    reply.clearCookie('access_token', {
      path: '/',
    });

    reply.clearCookie('refresh_token', {
      path: '/',
    });

    return reply.code(200).send({
      message: 'Logout successful',
    });
  };

  const refreshToken = async (request, reply) => {
    const signedRefreshToken = request.cookies.refresh_token;

    if (!signedRefreshToken) {
      return reply.code(401).send({
        message: 'Refresh token missing',
      });
    }

    // verify signed cookie
    const { value: token, valid } =
      request.unsignCookie(signedRefreshToken);

    if (!valid || !token) {
      reply.clearCookie('access_token', { path: '/' });
      reply.clearCookie('refresh_token', { path: '/' });

      return reply.code(401).send({
        message: 'Invalid refresh token',
      });
    }

    try {
      // verify jwt
      const decoded = fastify.jwt.verify(token, {
        secret: process.env.REFRESH_TOKEN_SECRET,
      });

      const user = await User.findByPk(decoded.id);

      if (!user) {
        reply.clearCookie('access_token', { path: '/' });
        reply.clearCookie('refresh_token', { path: '/' });

        return reply.code(401).send({
          message: 'User not found',
        });
      }

      // compare with db token
      if (user.refreshToken !== token) {
        reply.clearCookie('access_token', { path: '/' });
        reply.clearCookie('refresh_token', { path: '/' });

        return reply.code(401).send({
          message: 'Refresh token mismatch',
        });
      }

      // generate new tokens
      const newAccessToken = generateAccessToken(user);


      // set cookies
      reply.setCookie('access_token', newAccessToken, {
        ...COOKIE_OPTIONS,
        maxAge: accessTokenExpires,
      });


      return reply.send({
        message: 'Token refreshed',
      });
    } catch (error) {
      // reply.clearCookie('access_token', { path: '/' });
      // reply.clearCookie('refresh_token', { path: '/' });

      return reply.code(401).send({
        message: 'Invalid or expired refresh token',
      });
    }
  };

  return {
    signUp,
    signIn,
    me,
    logout,
    refreshToken
  };
};