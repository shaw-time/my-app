// import React from "react";

// class ErrorBoundary extends React.Component{
//   state={
//     hasError: false
//   };

//   static getDerivedStateFromError(error){
//     return {hasError: true}
//   }

//   componentDidCatch(error, info){

//     console.error(error);
//     console.error(info);


//   }

//   render(){
//     if(this.state.hasError) {
//       <>
//    return <h1>Something Went Wrong!!!!!</h1>
    
//     </>
//     }

//     return this.props.children;
    
//   }
// }

// export default ErrorBoundary;

import React from "react";

class ErrorBoundary extends React.Component {
  state = {
    hasError: false
  };

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error(error);
    console.error(info);
  }

  render() {
    if (this.state.hasError) {
      return <h1>Something Went Wrong!!!!!</h1>;
    }

    return this.props.children;
  }
}

export default ErrorBoundary;