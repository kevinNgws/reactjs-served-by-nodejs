import HttpStatus from "http-status-codes";
/**
 * Returns json message
 *
 * @param {object} req
 * @param {object} res
 * @returns {*}
 */
export function ping(req, res) {
  res.status(HttpStatus.OK).json({
    message: "pong",
  });
}
