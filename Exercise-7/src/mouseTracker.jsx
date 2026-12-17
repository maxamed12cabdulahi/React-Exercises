import { useState, useEffect } from "react";

const MouseTracker = () => {

 const [Coords, setCoords] = useState ({ x: 0, y: 0 });

 useEffect(() => {
      const handleMouseMove = (e) => {
        setCoords({ x: e.clientX, y: e.clientY });
     }

      window.addEventListener('mousemove', handleMouseMove);

      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
      };
    }, []);



 return (
    <div>
        <p> Mouse : {Coords.x}</p>
        <p> Mouse : {Coords.y}</p>
    </div>
 );

}

export default MouseTracker;
