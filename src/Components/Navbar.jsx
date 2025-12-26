import React from 'react';
import PixabayContext from '../Context/PixabayContext';
import { useContext } from 'react'; 

const Navbar = () => {
    const {fetchImageByCategory ,onSubmitHandler ,inputData,setinputData} = useContext(PixabayContext) ;
    return (
        <div className='nav-bar'>
            <div className="container text-center my-3 text=bold">
                <button type="button" className="btn btn-outline-primary mx-3" onClick={()=>fetchImageByCategory('nature')}>Nature</button>
                <button type="button" className="btn btn-outline-warning mx-3" onClick={()=>fetchImageByCategory('science')}>Science</button>
                <button type="button" className="btn btn-outline-success mx-3" onClick={()=>fetchImageByCategory('computer')}>Computer</button>
                <button type="button" className="btn btn-outline-danger mx-3" onClick={()=> fetchImageByCategory('buildings')}>Buildings</button>
                <button type="button" className="btn btn-outline-warning mx-3" onClick={()=>fetchImageByCategory('animals')}>Animals</button>
                <button type="button" className="btn btn-outline-primary mx-3" onClick={()=>fetchImageByCategory('food')}>Food</button>
                <button type="button" className="btn btn-outline-info mx-3" onClick={()=>fetchImageByCategory('travel')}>Travel</button>
                <button type="button" className="btn btn-outline-light mx-3" onClick={()=>fetchImageByCategory('fashion')}>Fashion</button>
                <button type="button" className="btn btn-outline-primary mx-3" onClick={()=>fetchImageByCategory('religion')}>Religion</button>
                <button type="button" className="btn btn-outline-primary mx-3" onClick={()=>fetchImageByCategory('sports')}>Sports</button>
            </div>

            <div >
                <form style={{textAlign:'center'}} onSubmit={onSubmitHandler}>
                    <input type='text' value={inputData}  onChange={(e)=>setinputData(e.target.value)}  style={{width:'30rem' }}></input>
                </form>
            </div>


        </div>
    )
}

export default Navbar;