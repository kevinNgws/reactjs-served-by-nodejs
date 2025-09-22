import HttpStatus from "http-status-codes";
import Reply from "./reply";
class GenericReply extends Reply {
  constructor(body) {
    super({ status: HttpStatus.OK, body });
  }
}

export default GenericReply;
