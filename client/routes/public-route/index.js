/**
 * For routes that required user to be loggedIn in before showing
 */

import React from "react";
import { Route, Redirect } from "react-router-dom";

import { useStateValue } from "../../state";

const PublicRoute = ({ component: Component, ...props }) => {
  const [{ auth }] = useStateValue();

  return (
    <Route
      {...props}
      render={() =>
        auth.loggedIn ? (
          <Redirect
            to={{
              pathname: props.redirectPathname,
            }}
          />
        ) : (
          <Component {...props} />
        )
      }
    />
  );
};

export default PublicRoute;
