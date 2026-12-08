import { useEffect } from "react";

const withLogger = (WrappedComponent, componentName) => {
  function Logged(props) {
    useEffect(() => {
      console.log(`Viewer reached: ${componentName}`);
    }, []);

    return <WrappedComponent {...props} />;
  }

  return Logged;
};

export default withLogger;
