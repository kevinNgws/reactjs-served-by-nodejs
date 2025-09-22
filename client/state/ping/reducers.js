import { PINGPONG } from "./constants";

export const INITIAL_STATE = {
  message: "ping",
};

/**
 * Always add in the type under action object
 * Use the type to check if there is a need to update the value
 * if there is no requirement, return the current state
 *
 * Reducers will always be called when dispatch is called even if its for other values
 *
 * default should either return the object state ({...state}), or an array (state)
 */
export default (state = INITIAL_STATE, action) => {
  switch (action.type) {
    case PINGPONG:
      return {
        ...state,
        message: "ping-pong",
      };
    default:
      return {
        ...state,
      };
  }
};
