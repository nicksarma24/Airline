const { StatusCodes } = require("http-status-codes");

const info = (req, res) => {
  return res.status(StatusCodes.OK).json({
    success: true,
    message: "Info route working fine",
    error: {},
    data: {},
  });
};

module.exports = {
  info,
};
