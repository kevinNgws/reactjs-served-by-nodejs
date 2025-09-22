import pingReducer, {
  INITIAL_STATE as PING_INITIAL_STATE,
} from "./ping/reducers";

export default ({ ping }, action) => {
  return {
    ping: pingReducer(ping, action),
  };
};

export const INITIAL_STATE = {
  ping: PING_INITIAL_STATE,
};
