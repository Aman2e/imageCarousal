import { useEffect, useState, useRef } from "react";
import data from "./data.json";
export default function ImageCarousal() {
  const LAST = data.length;

  const ref = useRef(null);

  const [index, setIndex] = useState(0);

  const handleNext = () => {
    setIndex((prevIndex) => {
      if (prevIndex == LAST - 1) {
        return 0;
      }
      return prevIndex + 1;
    });
  };

  useEffect(() => {
    ref.current = setInterval(handleNext, 1000);
    return () => {
      clearInterval(ref.current);
    };
  }, []);

  const handlePrev = () => {
    if (index == 0) {
      setIndex(LAST - 1);
    } else {
      setIndex(index - 1);
    }
  };
  return (
    <div
      onMouseEnter={() => clearInterval(ref.current)}
      onMouseLeave={() => (ref.current = setInterval(handleNext, 1000))}
      className="container"
    >
      <div onClick={handlePrev} className="left-btn">
        {"<"}
      </div>
      <img src={data[index].download_url} alt="" />
      <div onClick={handleNext} className="right-btn">
        {">"}
      </div>
    </div>
  );
}
