import { StyleSheet, Text, View } from "react-native";
import { useIsFocused } from "@react-navigation/native";
import {
  Camera,
  useCameraDevice,
  useCameraPermission,
  useFrameOutput,
  type Frame,
} from "react-native-vision-camera";

export default function TabTwoScreen() {
  const isFocused = useIsFocused();
  const device = useCameraDevice("back");
  const { hasPermission, requestPermission } = useCameraPermission();

  const frameOutput = useFrameOutput({
    pixelFormat: "rgb",
    onFrame(frame: Frame) {
      "worklet";

      console.log(`Frame: ${frame.width}x${frame.height}`);

      // IMPORTANT in VisionCamera V5
      frame.dispose();
    },
  });

  if (!hasPermission) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>Camera permission needed</Text>
        <Text style={styles.button} onPress={requestPermission}>
          Grant permission
        </Text>
      </View>
    );
  }

  if (device == null) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>No camera found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Camera
        style={StyleSheet.absoluteFill}
        device={device}
        isActive={isFocused}
        frameOutput={frameOutput}
      />

      <View style={styles.overlay}>
        <Text style={styles.overlayText}>VisionCamera V5 running ✅</Text>
        <Text style={styles.overlayText}>Check logs for frames</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "black",
    padding: 20,
  },
  text: {
    color: "white",
    fontSize: 18,
    marginBottom: 16,
  },
  button: {
    color: "#4da3ff",
    fontSize: 18,
    fontWeight: "bold",
  },
  overlay: {
    position: "absolute",
    bottom: 40,
    left: 20,
    right: 20,
    padding: 16,
    backgroundColor: "rgba(0,0,0,0.5)",
    borderRadius: 12,
  },
  overlayText: {
    color: "white",
    fontSize: 16,
  },
});