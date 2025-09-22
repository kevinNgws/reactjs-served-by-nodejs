import HttpStatus from "http-status-codes";

class Exception extends Error {
  constructor({ message, addInfo }) {
    super("");

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, Exception);
    }

    this.status = HttpStatus.INTERNAL_SERVER_ERROR;
    this.message = message;
    this.addInfo = addInfo;
  }
}

export default Exception;
