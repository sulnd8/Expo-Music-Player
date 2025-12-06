import { useEffect, useState } from "react";

export default function useMusicFiles() {
  const [tracks, setTracks] = useState([]);

  const getMusic = async () => {
    // Hardcode tracks từ assets (thay uri thật của bạn)
    const musicFiles = [
      {
        id: "1",
        title: "Sample Song 1",
        artist: "Demo Artist",
        url: require("../../assets/sounds/sample1.mp3").uri, // Expo tự generate uri
        duration: 180, // 3 phút
      },
      {
        id: "2",
        title: "Sample Song 2",
        artist: "Demo Artist",
        url: require("../../assets/sounds/sample2.mp3").uri,
        duration: 240, // 4 phút
      },
      // Thêm nhiều hơn nếu muốn
    ];
    setTracks(musicFiles);
  };

  useEffect(() => {
    getMusic();
  }, []);

  return { tracks, refresh: getMusic };
}
