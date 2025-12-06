export default function useMusicFiles() {
  // const [tracks, setTracks] = useState([]);
  // const [permissionResponse, requestPermission] = MediaLibrary.usePermissions();
  // const getMusic = async () => {
  //   if (permissionResponse?.status !== "granted") {
  //     await requestPermission();
  //   }
  //   const media = await MediaLibrary.getAssetsAsync({
  //     mediaType: "audio",
  //     first: 500,
  //   });
  //   const musicFiles = media.assets
  //     .filter((file) => file.filename.toLowerCase().endsWith(".mp3"))
  //     .map((file) => ({
  //       id: file.id,
  //       title: file.filename.replace(".mp3", ""),
  //       artist: "Local",
  //       url: file.uri,
  //       duration: file.duration ? Math.floor(file.duration) : 0,
  //     }));
  //   setTracks(musicFiles);
  // };
  // useEffect(() => {
  //   getMusic();
  // }, []);
  // return { tracks, refresh: getMusic };
  const tracks = [
    {
      id: "1",
      title: "Sample Track 1",
    },
    {
      id: "2",
      title: "Sample Track 2",
    },
  ];
  return { tracks, refresh: () => {} };
}
