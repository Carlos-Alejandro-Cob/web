module.exports = async () => {
  await global.__SERVER__.close();
};
