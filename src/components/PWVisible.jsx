import React, { useState } from 'react';

export default function PWVisible({id, value, onChange, name}){
    const [pwVisible, setpwVisible] = useState(false);

    const togglepwVisibility = () => {
        setpwVisible(!pwVisible);
    };

  return (
    <>
      <input
        type={pwVisible ? 'text' : 'password'}
        placeholder="Enter a your password"
        id={id}
        name={name}
        className="utBd20"
        value={value}
        onChange={onChange}
      />
      <button 
        type="button"
        onClick={togglepwVisibility}
        className="toggleVisible"
      >
        {pwVisible ? '숨기기' : '보기'}
      </button>
    </>
  );
};