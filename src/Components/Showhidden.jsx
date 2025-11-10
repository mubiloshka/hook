import React, { useState } from 'react';
import img from '../assets/image 1.png';

const ShowHidden = () => {
  const [show, setShow] = useState(true);

  return (
    <div className="flex flex-col items-center ">
      <div className="mb-4 space-x-4">
        <button
          onClick={() => setShow(false)}
          className="px-4 py-2 bg-red-500 text-white rounded"
        >
          Скрыть
        </button>
        <button
          onClick={() => setShow(true)}
          className="px-4 py-2 bg-green-500 text-white rounded"
        >
          Показать
        </button>
      </div>

      {show && (
        <img
          src={img}
          alt=""
          className="w-72 rounded "
        />
      )}
    </div>
  );
};

export default ShowHidden;
