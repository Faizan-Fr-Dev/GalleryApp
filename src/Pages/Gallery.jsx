import React from "react";
import axios from "axios";
import { useState } from "react";
import { useEffect } from "react";

const App = () => {
  const [userData, setUserData] = useState([]);
  const [index, setindex] = useState(1);

  async function getdata() {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=25`,
    );
    setUserData(response.data);
    console.log(response.data);
  }

  useEffect(
    function () {
      getdata();
    },
    [index],
  );

  let printUserData = (
    <h3 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-gray-400 font-semibold text-sm">
      Loading...
    </h3>
  );

  if (userData.length > 0) {
    printUserData = userData.map(function (elem, idx) {
      return (
        <a href={elem.url} target="_blank" key={idx}>
          <div>
            <div className="h-40 w-44 bg-white overflow-hidden rounded-xl">
              <img
                className="h-full w-full object-cover"
                src={elem.download_url}
                alt=""
              />
            </div>
            <h2 className="font-bold text-xl">{elem.author}</h2>
          </div>
        </a>
      );
    });
  }

  return (
    
    <>  
   
     
      <nav className="flex items-center justify-between px-8 py-4 bg-amber-500">
        <h1 className="text-2xl font-bold text-black">GalleryApp</h1>

        <ul className="flex gap-6 text-black font-bold">
          <li>
            <a href="/" className="transition-all duration-300 ease-in-out hover:text-white">
              Home
            </a>
          </li>
          <li>
            <a href="/about" className="transition-all duration-300 ease-in-out hover:text-white">
              About
            </a>
          </li>
          <li>
            <a href="/Gallery" className="transition-all duration-300 ease-in-out hover:text-white">
              Gallery
            </a>
          </li>
          <li>
            <a href="/contact" className="transition-all duration-300 ease-in-out hover:text-white">
              Contact
            </a>
          </li>
        </ul>
      </nav>

      <div className="p-4 h-full overflow-auto text-white bg-black">
        <div className="flex flex-wrap gap-5 justify-center items-center pb-5">
          {printUserData}
        </div>

        {userData.length > 0 && (
          <div className="flex justify-center items-center p-2 gap-6">
            <button
              style={{ opacity: index == 1 ? 0.6 : 1 }}
              onClick={() => {
                if (index > 1) {
                  setindex(index - 1);
                }
                setUserData([]);
              }}
              className="px-5 py-2 text-lg font-bold bg-amber-500 text-black cursor-pointer rounded active:scale-95"
            >
              Prev
            </button>

            <h4>Page {index}</h4>

            <button
              onClick={() => {
                setUserData([]);
                setindex(index + 1);
              }}
              className="px-5 py-2 text-lg font-bold bg-amber-500 text-black cursor-pointer rounded active:scale-95"
            >
              Next
            </button>
          </div>
        )}
      </div>



 
</>
  );
};

export default App;
