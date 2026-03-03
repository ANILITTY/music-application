// import React, { useContext } from 'react'
// import { AlbumContextAPI } from '../../context/AlbumContext'
// import Spinner from '../../helpers/Spinner'
// import { NavLink } from 'react-router-dom'

// const Dashboard = () => {
//     let {album,isLoading}=useContext(AlbumContextAPI)
//     console.log(album);
    
//   return (
//    <div className='bg-slate-800 p-8 w-[80%]'>
//     <h2 className='text-3xl font-semibold'> Albums </h2>
//         <section className='mt-4 flex gap-4'>
//            {album.map((album)=>{
//                return(
//                 <NavLink to="/album-details" state={{album}} key={album.albumID} className='p-4 bg-slate-900 rounded-lg ml-6 border-white '>
//                  <img src={album.albumPoster} alt=""  className='w-[150px] h-[150px] rounded-lg '/>
//                  <h3 className='text-xl mt-2 text-center font-semibold '>
//                     {album.albumTitle}
//                  </h3>
//                 </NavLink>
//                )
//            })}
//         </section>
//     {isLoading&&Spinner}
  
//    </div>
//   )
// }

// export default Dashboard
import React, { useContext } from 'react'
import { AlbumContextAPI } from '../../context/AlbumContext'
import Spinner from '../../helpers/Spinner'
import { NavLink } from 'react-router-dom'

const Dashboard = () => {

  const { album, isLoading } = useContext(AlbumContextAPI)

  console.log("Albums:", album);

  return (
    <div className='bg-slate-800 p-8 w-[80%] text-white'>
      <h2 className='text-3xl font-semibold'>Albums</h2>

      {isLoading && <Spinner />}

      <section className='mt-4 flex gap-4 flex-wrap'>
        {album?.length > 0 ? (
          album.map((item) => (
            <NavLink
              to="/album-details"
              state={{ album: item }}
              key={item.albumID}
              className='p-4 bg-slate-900 rounded-lg border-white'
            >
              <img
                src={item.albumPoster}
                alt=""
                className='w-[150px] h-[150px] rounded-lg'
              />
              <h3 className='text-xl mt-2 text-center font-semibold'>
                {item.albumTitle}
              </h3>
            </NavLink>
          ))
        ) : (
          !isLoading && <p>No albums found</p>
        )}
      </section>
    </div>
  )
}

export default Dashboard