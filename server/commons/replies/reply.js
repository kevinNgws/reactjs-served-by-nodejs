class Reply {
  constructor({ status, body = null }) {
    this.status = status;
    this.body = body;
  }
}

export default Reply;
