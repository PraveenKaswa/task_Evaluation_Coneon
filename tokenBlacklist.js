
const blacklistedTokens = new Set();

const addToBlacklist = (token) => {
  blacklistedTokens.add(token);
  console.log(`Token added to blacklist. Total blacklisted: ${blacklistedTokens.size}`);
};

const isBlacklisted = (token) => {
  return blacklistedTokens.has(token);
};

const getBlacklistedTokens = () => {
  return Array.from(blacklistedTokens);
};

const clearBlacklist = () => {
  blacklistedTokens.clear();
  console.log('Blacklist cleared');
};

module.exports = {
  addToBlacklist,
  isBlacklisted,
  getBlacklistedTokens,
  clearBlacklist
};