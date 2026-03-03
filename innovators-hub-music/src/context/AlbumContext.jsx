import { collection, getDocs } from "firebase/firestore";
import { createContext, useEffect, useState } from "react";
import { __DB } from "../Backend/FirebaseConfig";

export const AlbumContextAPI = createContext();

const AlbumProvider = ({ children }) => {

  const [album, setAlbum] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const [songs, setSongs] = useState([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSongIndex, setCurrentSongIndex] = useState(null);

  useEffect(() => {

    const fetchAlbum = async () => {
      try {
        setIsLoading(true);

        const album_collection = collection(__DB, "album_collection");
        const albumSnapshot = await getDocs(album_collection);

        const albumList = albumSnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));

        console.log("Fetched Albums:", albumList);

        setAlbum(albumList);

      } catch (error) {
        console.log(error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAlbum();

  }, []);

  return (
    <AlbumContextAPI.Provider
      value={{
        album,
        isLoading,
        songs,
        setSongs,
        isPlaying,
        setIsPlaying,
        currentSongIndex,
        setCurrentSongIndex
      }}
    >
      {children}
    </AlbumContextAPI.Provider>
  );
};

export default AlbumProvider;