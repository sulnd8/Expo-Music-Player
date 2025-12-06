import { Audio } from "expo-av";
import React, { useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import useMusicFiles from "../../src/hooks/useMusicFiles";

export default function HomeScreen() {
  const { tracks } = useMusicFiles();
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [playingIndex, setPlayingIndex] = useState<number>(-1);
  const [isPlaying, setIsPlaying] = useState(false);

  async function playTrack(index: number) {
    // Dừng bài cũ nếu đang phát
    if (sound) await sound.unloadAsync();

    const { sound: newSound } = await Audio.Sound.createAsync(
      { uri: tracks[index].url },
      { shouldPlay: true }
    );
    setSound(newSound);
    setPlayingIndex(index);
    setIsPlaying(true);

    newSound.setOnPlaybackStatusUpdate((status) => {
      if (status.isLoaded && status.didJustFinish) {
        setIsPlaying(false);
      }
    });
  }

  async function togglePlayPause() {
    if (sound) {
      if (isPlaying) await sound.pauseAsync();
      else await sound.playAsync();
      setIsPlaying(!isPlaying);
    }
  }

  if (tracks.length === 0) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#1DB954" />
        <Text style={styles.loadingText}>Đang tải nhạc của bạn...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Thư viện nhạc ({tracks.length} bài)</Text>
      <FlatList
        data={tracks}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <TouchableOpacity
            style={styles.trackItem}
            onPress={() => playTrack(index)}
          >
            <Image
              source={require("../../assets/images/icon.png")}
              style={styles.artwork}
            />
            <View style={styles.info}>
              <Text style={styles.trackTitle} numberOfLines={1}>
                {item.title}
              </Text>
              <Text style={styles.artist}>Local file</Text>
            </View>
            {playingIndex === index && (
              <Text style={{ marginRight: 15, color: "#1DB954" }}>
                {isPlaying ? "▶" : "❚❚"}
              </Text>
            )}
          </TouchableOpacity>
        )}
      />
      {playingIndex !== -1 && (
        <View style={styles.miniPlayer}>
          <Text style={{ color: "#fff", flex: 1 }} numberOfLines={1}>
            {tracks[playingIndex].title}
          </Text>
          <TouchableOpacity onPress={togglePlayPause}>
            <Text style={{ fontSize: 24, marginHorizontal: 20 }}>
              {isPlaying ? "❚❚" : "▶"}
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#121212" },
  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#121212",
  },
  loadingText: { color: "#fff", marginTop: 20, fontSize: 16 },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    marginVertical: 20,
  },
  trackItem: { flexDirection: "row", padding: 15, alignItems: "center" },
  artwork: { width: 56, height: 56, borderRadius: 8, backgroundColor: "#333" },
  info: { marginLeft: 15, flex: 1 },
  trackTitle: { color: "#fff", fontSize: 17, fontWeight: "600" },
  artist: { color: "#aaa", fontSize: 14 },
  miniPlayer: {
    backgroundColor: "#1DB954",
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
  },
});
