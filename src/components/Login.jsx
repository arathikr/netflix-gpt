import React from 'react';
import Header from './Header';

const Login = () => {
  return (
    <div>
      <Header />
      <div className='absolute'>
        <img
          src='https://assets.nflxext.com/ffe/siteui/vlv3/2f5a878d-bbce-451b-836a-398227a34fbf/web/IN-en-20241230-TRIFECTA-perspective_5ab944a5-1a71-4f6d-b341-8699d0491edd_large.jpg'
          alt='Logo'
        />
      </div>
      <form className='w-3/12 relative p-12 bg-black'>
        <input type='text' placeholder='Email Address' className='p-2 m-2' />
        <input type='password' placeholder='Password' className='p-2 m-2' />
        <button className='p-4 m-4'>Sign In</button>
      </form>
    </div>
  );
};

export default Login;
