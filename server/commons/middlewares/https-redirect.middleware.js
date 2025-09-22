/**
 * Redirect to https middleware
 *
 * @param {object} req
 * @param {object} res
 * @param {function} next
 *
 */

export default (req, res, next) => {
  const { protocol } = req;
  const { host } = req.headers;

  console.log("redirect-middleware:", `${protocol}://host`);

  if (process.env.BUILD === "remote" && process.env.FLAVOR === "staging") {
    // selfed-call no need to redirect
    // if () {
    // }
    console.log("req.secure", req.secure);
    // if (!req.secure) {
    // }

    // const schema = req.headers["x-forwarded-proto"];

    if (!req.secure) {
      // the statement for performing our redirection

      const { url: path } = req;
      const ipWithPort = host;
      const ipPort = ipWithPort.split(":");
      const ip = ipPort[0];
      const port = ipPort[1];
      // path

      console.log("redirect-ip:", ip);
      console.log(
        "redirect:process.env.APP_HTTPS_PORT",
        process.env.APP_HTTPS_PORT
      );
      console.log("redirect:path", path);

      const redirect = `https://${ip}:${process.env.APP_HTTPS_PORT}${path}`;

      console.log("redirect:", redirect);

      return res.redirect(redirect);
    } else {
      return next();
    }
  } else {
    return next();
  }
};
