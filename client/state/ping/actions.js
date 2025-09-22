import { PINGPONG } from "./constants";
/**
 * Always add in the type of action
 * The type will be used in reducer to determine if there is a new value to be updated
 *
 * This is important as all reducers will be triggered when a dispatch is called
 */
export const pingPong = () => ({
  type: PINGPONG,
});
