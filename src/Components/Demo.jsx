import React,{useState} from "react";

const Demo =() => {
  const [count1, setCount1]= useState(0);
  const count2 =useRef(0);
  const handleStateClick =()=>{
    setCount1(count1 +1);
  };

return(

  

  
    

  };

  const handleRefClick =()=>{
    
    count2.current= count2.current + 1
    console.log("Ref Count: ",count2.current)
  };
  <>

  <button type="button" onClick={handleStateClick}> UseState increment </button>


    <button type="button" onClick={handleRefClick}>  useRef increment </button>
  <span>Ref Count{count2.current}</span>
  
  </>


)


}

export default Demo