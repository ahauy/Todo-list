import React from 'react';

const Header = () => {
  return (
    <div className='space-y-2 text-center'>
      <h1 className='text-[70px] font-bold text-transparent bg-primary bg-clip-text'>Todo List</h1>
      <p className='text-muted-foreground text-[25px]'>Set your target and keep trying until you reach it 💪</p>
    </div>
  );
};

export default Header;