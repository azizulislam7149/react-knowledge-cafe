import React from 'react';
import profile from '../../../images/profile.png'

const Header = () => {
    return (
        <div className='flex justify-between items-center p-5 bg-teal-200 border-b-blue-400 border-b-2'>
            <h1>Knowledge Cafe</h1>
            <img src={profile} alt="" />
            
        </div>
    );
};

export default Header;