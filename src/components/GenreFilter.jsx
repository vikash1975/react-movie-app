import React from 'react'

const GenreFilter = ({genres,setSelectedGenre}) => {

  return (
   <div className="genre-buttons">
    {genres.map((genre,index)=>(
      <button 
      key={index}
      className='genre-btn'
      onClick={()=>{
        console.log("Selected",genre);
        setSelectedGenre(genre)  
      }}
      >{genre}</button>
    ))}
   </div>
  )
}

export default GenreFilter;