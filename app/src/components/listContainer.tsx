import { useEffect } from "react";

const ListContainer = () => {
  useEffect(() => {
    /* 
    fetch the top 50 from the API 
    map list of level objects into atricle elements
        
        */
  }, []);

  return (
    <div className="h-full flex flex-col gap-4 items-center y-overflow-scroll"></div>
  );
};

export default ListContainer;
