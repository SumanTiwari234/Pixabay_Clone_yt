import React from 'react';
import PixabayContext from '../Context/PixabayContext';
import { useContext } from 'react';

const Images = () => {
    const dataArray = useContext(PixabayContext);
    // const {imageData} = useContext(PixabayContext) ;
    console.log("dataarray = ", dataArray)
    return (
        <div className="container my-5">
               <div className='wrapper'>
            {dataArray.imageData.map((data) =>
                <div
                    key={data.id}
                >
                    <div className="item">
                        <img src={data.largeImageURL} className='imageStyle'/>
                    </div>

                </div>
            )}
        </div>
        </div>
       
    )
}

export default Images;