import { useRouteError } from "react-router-dom";

export const ErrorPage = () => {
  // useRouteError() is a React Router hook that returns the error thrown during the loading or rendering of a route so it can be handled in an error boundary component.
  const error = useRouteError();
  console.log(error);

  return (
    <div>
      <h1>Oops! An error occurred.</h1>;{error && <p>{error.data}</p>}
    </div>
  );
};
