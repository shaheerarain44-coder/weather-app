
import { useEffect, useState } from 'react';
import Search from '../search';
export default function Weather(){
    const [search,setsearch] = useState('');
    const[loading,setloading] = useState(false);
    const[weatherData,setweatherData] = useState(null)
    const[error,seterror] = useState('')

async function fetchWeatherData(param){
    if(!param.trim()) return;
    setloading(true);
    seterror('');
    try{
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(param.trim())}&units=metric&appid=e248b1d6c2dbd2510762e0677d1f3994`);
        const data = await response.json();
        if(!response.ok){
            setweatherData(null);
            seterror(data.message);
            return;
        }
        setweatherData(data);
    }
    catch(e){
        setweatherData(null);
        seterror(e.message);
    }
    finally{
        setloading(false);
    }
}
function handleSearch(){
    fetchWeatherData(search)
}

 function getCurrentData(){
    return new Date().toLocaleDateString('en-us',
  { weekday : 'long',
    month : 'long',
    day : 'numeric',
    year : 'numeric'})
 }
useEffect(()=>{
    fetchWeatherData("london")
},[])


    return <div>
             <Search
             search={search}
             setSearch={setsearch}
             handleSearch={handleSearch}
             />
             {
                loading ? <div className='loading'>Loading...</div> :
                error ? <p className='description'>Error: {error}</p> :
                !weatherData ? null :
                <div>
                    <div className='city-name'>
                        <h2>{weatherData?.name},<span> {weatherData?.sys?.country}</span></h2> 
                </div>
                <div className='data'>
                    <span>{getCurrentData()}</span>
                </div>
                <div className='temp'>{weatherData?.main?.temp}<p className='deg'>°C</p></div>
                <p className='description'>
                    {weatherData && weatherData.weather &&   weatherData.weather[0]?weatherData.weather[0].description: ''}
                </p>
                <div className='weather-info'>
                    <div className='column'>
                        <div >
                             <p className='wind'>
                                {weatherData?.wind?.speed}m/s
                             </p>
                             <p>Wind Speed</p>
                        </div>
                    </div>
                    <div className='column'>
                        <div  >
                             <p className='humidity'>
                                {weatherData?.main?.humidity}%
                             </p>
                             <p>Humidity</p>
                        </div>
                        
                    </div>
                 </div>
                   {weatherData?.weather?.[0] && (
              <div>
                <img
                  src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
                  alt={weatherData.weather[0].description}
                />
              </div>
            )}
                </div>
                
             }
          
        </div>
}