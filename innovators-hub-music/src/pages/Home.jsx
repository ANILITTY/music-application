// import React from 'react'
// // import { AlbumContextAPI } from '../context/AlbumContext';
// // import { useContext } from 'react';
// import Sidebar from '../components/home/Sidebar';
// import { Outlet } from 'react-router-dom';
// import { useContext } from 'react';
// import { AlbumContextAPI } from '../context/AlbumContext';
// import CustomAudioPlayer from 'react-pro-audio-player';

// const Home = () => {

//    let{songs,setSongs,isPlaying,setIsPlaying,currentSongIndex,setCurrentSongIndex}=useContext(AlbumContextAPI)

//   return (
//     <>
//     <div  className='flex bg-slate-700 min-h-[calc(100vh-70px)] '>
//       <Sidebar/>
//       <Outlet/>
//     </div>
//     {currentSongIndex !== null && (
//         <CustomAudioPlayer
//           songs={songs}
//           isPlaying={isPlaying}
//           currentSongIndex={currentSongIndex}
//           onPlayPauseChange={setIsPlaying}
//           onSongChange={setCurrentSongIndex}
//           songUrlKey="songURL"
//           songNameKey="songName"
//           songThumbnailKey="songThumbnailURL" 
//           songSingerKey="songSingers"
//         />
//       )}
//     </>

//   )
// }

// export default Home
import React, { useContext } from 'react'
import Sidebar from '../components/home/Sidebar'
import { Outlet } from 'react-router-dom'
import { AlbumContextAPI } from '../context/AlbumContext'
import CustomAudioPlayer from 'react-pro-audio-player'

const Home = () => {

  const {
    songs,
    isPlaying,
    setIsPlaying,
    currentSongIndex,
    setCurrentSongIndex
  } = useContext(AlbumContextAPI)

  return (
    <>
      <div className='flex bg-slate-700 min-h-[calc(100vh-70px)]'>
        <Sidebar />
        <Outlet />
      </div>

      {currentSongIndex !== null && (
        <CustomAudioPlayer
          songs={songs}
          isPlaying={isPlaying}
          currentSongIndex={currentSongIndex}
          onPlayPauseChange={setIsPlaying}
          onSongChange={setCurrentSongIndex}
          songUrlKey="songURL"
          songNameKey="songName"
          songThumbnailKey="songThumbnailURL"
          songSingerKey="songSingers"
        />
      )}
    </>
  )
}

export default Home