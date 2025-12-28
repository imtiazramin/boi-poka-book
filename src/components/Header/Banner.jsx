import React from 'react';

import bookImage from '../../assets/books.jpg'

const Banner = () => {
    return (
        <div className='flex justify-around items-center p-14 w-full mx-auto gap-20'>
            <div>
                <h1>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem, totam.</h1>
                <button className='btn btn-nature'>test</button>
            </div>
            <div>
                <img className='w-5/12' src={bookImage} alt="" />
            </div>
        </div>
    );
};

export default Banner;