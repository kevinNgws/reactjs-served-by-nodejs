import { useStateValue } from "../../index";
import { pingPong } from "../actions";

const usePing = () => {
  const [{ ping }, dispatch] = useStateValue();
  //  const setPing = async ({ values, action }) => {
  const setPing = async () => {
    dispatch(pingPong());
  };

  return [ping, setPing];
};

export default usePing;
