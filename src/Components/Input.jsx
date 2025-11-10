 import React, { useState } from 'react';

const Input = () => {
  const [name, setName] = useState('');

  return (
    <div className="flex flex-col items-center justify-center bg-gray-100 p-6">
      <input
        type="text"
        placeholder="Введите имя"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="mb-4 px-4 py-2 border border-gray-300 rounded "
      />
      <h1 className="text-2xl font-semibold text-gray-800">
        Привет { name}!
      </h1>
    </div>
  );
};

export default Input
