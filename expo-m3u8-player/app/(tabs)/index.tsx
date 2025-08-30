import { useEvent } from 'expo';
import { useVideoPlayer, VideoView, VideoSource } from 'expo-video';
import { StyleSheet, View, Button } from 'react-native';

const source = '';

const hlsStream: VideoSource = {
  // uri: 'http://sample.vodobox.net/skate_phantom_flex_4k/skate_phantom_flex_4k.m3u8',
  uri:process.env.STREAM_URL,
  contentType: 'hls', // Important for iOS to recognize it as HLS
};

export default function HomeScreen() {
  const player = useVideoPlayer(hlsStream, player => {
    player.loop = true;
    player.play();
    player.staysActiveInBackground = true;
  });

  const { isPlaying } = useEvent(player, 'playingChange', { isPlaying: player.playing });

  return (
    <View style={styles.contentContainer}>
      <VideoView  style={styles.video} player={player} allowsFullscreen allowsPictureInPicture
      startsPictureInPictureAutomatically />
    </View>
  );
}

const styles = StyleSheet.create({
  contentContainer: {
    flex: 1,
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 50,
  },
  video: {
    width: 350,
    height: 275,
    borderRadius: 8
  },
  controlsContainer: {
    padding: 10,
  },
});
