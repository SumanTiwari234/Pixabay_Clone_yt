import React from 'react';
import PixabayContext from './PixabayContext';
import { useEffect ,useState} from 'react';

const PixabayState = (props) => {
    const [imageData, setImageData] = useState([]) ;
    const [inputData, setinputData] = useState(' ');
    
    const api_Key = "53887405-47894a20ed719dd7c72877c3b";

    useEffect(() => {
        const fetchDataFromApi = async () => {
            const api = await fetch(`https://pixabay.com/api/?key=${api_Key}&q=yellow+flowers&image_type=photo&pretty=true&per_page=100`) ;
            const dataFromApi = await api.json();
            console.log(dataFromApi);
            console.log(dataFromApi.hits) ;
            setImageData(dataFromApi.hits)

        }
        fetchDataFromApi() ;
    }, []);

    const fetchImageByCategory = async(cat)=>{
        const api = await fetch(`https://pixabay.com/api/?key=${api_Key}&category=${cat}&image_type=photo&pretty=true&per_page=100`) ;
            const dataFromApi = await api.json();
            console.log(dataFromApi);
            console.log(dataFromApi.hits) ;
            setImageData(dataFromApi.hits)
    }

    const onSubmitHandler = async(e)=>{
          e.preventDefault();
          console.log("searching for=",inputData);
         const api = await fetch(`https://pixabay.com/api/?key=${api_Key}&q=${inputData}&image_type=photo&pretty=true&per_page=100`) ;
            const dataFromApi = await api.json();
            console.log(dataFromApi);
            console.log(dataFromApi.hits) ;
            setImageData(dataFromApi.hits)

            setinputData('')
    }

    return (
        <PixabayContext.Provider value={{imageData ,fetchImageByCategory ,inputData,setinputData, onSubmitHandler }}>
            {props.children}
        </PixabayContext.Provider>
    )
}

export default PixabayState ;