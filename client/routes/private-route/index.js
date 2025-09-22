/**
 * For routes that required user to be loggedInIn in before showing
 */

import React, { useEffect } from "react";
import { Route, Redirect } from "react-router-dom";
import { useStateValue } from "../../state";

const PrivateRoute = ({ component: Component, ...props }) => {
  const [{ auth }] = useStateValue();

  return (
    <Route
      {...props}
      render={() =>
        !auth.loggedIn ? <Redirect to={"/"} /> : <Component {...props} />
      }
    />
  );
};

export default PrivateRoute;
