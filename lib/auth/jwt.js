import jwt from 'jsonwebtoken';

/**
 * Generate a JWT token for mobile authentication
 * @param {Object} payload - User data to include in the token
 * @returns {Object} - Object containing access token and refresh token
 */
export function generateTokens(payload) {
  // Create access token (short-lived)
  const accessToken = jwt.sign(
    payload,
    process.env.JWT_SECRET,
    { expiresIn: '1h' }
  );
  
  // Create refresh token (long-lived)
  const refreshToken = jwt.sign(
    { id: payload.id },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: '7d' }
  );
  
  return {
    accessToken,
    refreshToken,
  };
}

/**
 * Verify a JWT token
 * @param {string} token - The token to verify
 * @param {boolean} isRefresh - Whether this is a refresh token
 * @returns {Object|null} - Decoded token payload or null if invalid
 */
export function verifyToken(token, isRefresh = false) {
  try {
    const secret = isRefresh ? process.env.JWT_REFRESH_SECRET : process.env.JWT_SECRET;
    return jwt.verify(token, secret);
  } catch (error) {
    return null;
  }
}

/**
 * Generate a new access token using a refresh token
 * @param {string} refreshToken - The refresh token
 * @param {Object} userData - Additional user data to include in the new token
 * @returns {string|null} - New access token or null if refresh token is invalid
 */
export function refreshAccessToken(refreshToken, userData) {
  const decoded = verifyToken(refreshToken, true);
  
  if (!decoded) return null;
  
  // Create a new access token
  const accessToken = jwt.sign(
    { id: decoded.id, ...userData },
    process.env.JWT_SECRET,
    { expiresIn: '1h' }
  );
  
  return accessToken;
}