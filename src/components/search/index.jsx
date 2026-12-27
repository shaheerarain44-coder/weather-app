export default function Search({search,setSearch,handleSearch}){
    return(
        <div   className="search-engine"   >
   <input
             type="text"
            placeholder="Enter City Name"
            name="search"
            value={search}
            onChange={(event)=>setSearch(event.target.value)}
             />
             <button onClick={handleSearch}>Search</button>
        
            </div>
    )
}
// https://api.openweathermap.org/data/2.5/weather?q=${search}&appid=e248b1d6c2dbd2510762e0677d1f3994