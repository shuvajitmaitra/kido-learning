import React, { useEffect, useMemo, useRef, useState } from "react";
import { Animated, Dimensions, Easing, PanResponder, Pressable, StyleSheet, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import * as Speech from "expo-speech";

import { Fruit } from "../types/fruit";
import StatBox from "./StatBox";

const { width: screenWidth } = Dimensions.get("window");
const SWIPE_THRESHOLD = screenWidth * 0.18;
const SWIPE_OUT_DISTANCE = screenWidth * 1.1;

type FruitCardProps = {
  canGoBack: boolean;
  canGoNext: boolean;
  direction: 1 | -1;
  fruit: Fruit;
  image: string;
  onNext: () => void;
  onPrevious: () => void;
};

export default function FruitCard({ canGoBack, canGoNext, direction, fruit, image, onNext, onPrevious }: FruitCardProps) {
  const cardOpacity = useRef(new Animated.Value(0)).current;
  const cardTranslateX = useRef(new Animated.Value(direction * 56)).current;
  const cardScale = useRef(new Animated.Value(0.96)).current;
  const imageOpacity = useRef(new Animated.Value(0)).current;
  const dragX = useRef(new Animated.Value(0)).current;
  const isTransitioning = useRef(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const resetCardPosition = () => {
    Animated.parallel([
      Animated.spring(dragX, {
        toValue: 0,
        damping: 20,
        stiffness: 180,
        mass: 0.95,
        useNativeDriver: true,
      }),
      Animated.spring(cardScale, {
        toValue: 1,
        damping: 18,
        stiffness: 160,
        mass: 0.95,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const speakFruitName = async () => {
    if (isSpeaking) {
      await Speech.stop();
      setIsSpeaking(false);
      return;
    }
    setIsSpeaking(true);
    Speech.speak(fruit.name, {
      language: "en",
      pitch: 1.0,
      rate: 0.85,
      onDone: () => setIsSpeaking(false),
      onStopped: () => setIsSpeaking(false),
      onError: () => setIsSpeaking(false),
    });
  };

  const completeSwipe = (swipeDirection: 1 | -1) => {
    if (isTransitioning.current) {
      return;
    }

    if ((swipeDirection === 1 && !canGoNext) || (swipeDirection === -1 && !canGoBack)) {
      resetCardPosition();
      return;
    }

    isTransitioning.current = true;

    Animated.parallel([
      Animated.timing(dragX, {
        toValue: swipeDirection * -SWIPE_OUT_DISTANCE,
        duration: 360,
        easing: Easing.bezier(0.22, 1, 0.36, 1),
        useNativeDriver: true,
      }),
      Animated.timing(cardOpacity, {
        toValue: 0,
        duration: 240,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      }),
      Animated.timing(cardScale, {
        toValue: 0.94,
        duration: 240,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      }),
    ]).start(({ finished }) => {
      if (!finished) {
        isTransitioning.current = false;
        return;
      }

      dragX.setValue(0);
      if (swipeDirection === 1) {
        onNext();
      } else {
        onPrevious();
      }
    });
  };

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, gestureState) =>
          Math.abs(gestureState.dx) > 8 && Math.abs(gestureState.dx) > Math.abs(gestureState.dy),
        onPanResponderGrant: () => {
          dragX.stopAnimation();
          cardScale.stopAnimation();
        },
        onPanResponderMove: (_, gestureState) => {
          if (isTransitioning.current) {
            return;
          }

          const draggingForward = gestureState.dx < 0;
          if ((draggingForward && !canGoNext) || (!draggingForward && !canGoBack)) {
            dragX.setValue(gestureState.dx * 0.18);
            return;
          }

          dragX.setValue(gestureState.dx);
          cardScale.setValue(0.985);
        },
        onPanResponderRelease: (_, gestureState) => {
          if (isTransitioning.current) {
            return;
          }

          if (gestureState.dx <= -SWIPE_THRESHOLD && canGoNext) {
            completeSwipe(1);
            return;
          }

          if (gestureState.dx >= SWIPE_THRESHOLD && canGoBack) {
            completeSwipe(-1);
            return;
          }

          resetCardPosition();
        },
        onPanResponderTerminate: () => {
          if (!isTransitioning.current) {
            resetCardPosition();
          }
        },
      }),
    [canGoBack, canGoNext],
  );

  useEffect(() => {
    isTransitioning.current = false;
    cardOpacity.setValue(0);
    dragX.setValue(0);
    cardTranslateX.setValue(direction * 56);
    cardScale.setValue(0.96);
    imageOpacity.setValue(0);

    Animated.parallel([
      Animated.timing(cardOpacity, {
        toValue: 1,
        duration: 700,
        easing: Easing.bezier(0.2, 0.8, 0.2, 1),
        useNativeDriver: true,
      }),
      Animated.timing(cardTranslateX, {
        toValue: 0,
        duration: 720,
        easing: Easing.bezier(0.16, 1, 0.3, 1),
        useNativeDriver: true,
      }),
      Animated.spring(cardScale, {
        toValue: 1,
        damping: 20,
        stiffness: 100,
        mass: 1,
        useNativeDriver: true,
      }),
      Animated.timing(imageOpacity, {
        toValue: 1,
        duration: 620,
        delay: 120,
        easing: Easing.bezier(0.2, 0.8, 0.2, 1),
        useNativeDriver: true,
      }),
    ]).start();
  }, [cardOpacity, cardScale, cardTranslateX, direction, dragX, fruit.name, image, imageOpacity]);

  const rotate = dragX.interpolate({
    inputRange: [-screenWidth * 0.5, 0, screenWidth * 0.5],
    outputRange: ["-8deg", "0deg", "8deg"],
    extrapolate: "clamp",
  });

  const nextStampOpacity = dragX.interpolate({
    inputRange: [-screenWidth * 0.35, -SWIPE_THRESHOLD, 0],
    outputRange: [1, 0.75, 0],
    extrapolate: "clamp",
  });

  const previousStampOpacity = dragX.interpolate({
    inputRange: [0, SWIPE_THRESHOLD, screenWidth * 0.35],
    outputRange: [0, 0.75, 1],
    extrapolate: "clamp",
  });

  const imageOverlayOpacity = dragX.interpolate({
    inputRange: [-screenWidth * 0.4, 0, screenWidth * 0.4],
    outputRange: [0.24, 0, 0.24],
    extrapolate: "clamp",
  });

  return (
    <Animated.View
      {...panResponder.panHandlers}
      style={[
        styles.card,
        {
          opacity: cardOpacity,
          transform: [{ translateX: Animated.add(cardTranslateX, dragX) }, { rotate }, { scale: cardScale }],
        },
      ]}
    >
      <View style={styles.imageWrapper}>
        <Animated.Image source={{ uri: image }} style={[styles.image, { opacity: imageOpacity }]} />
        <LinearGradient colors={["transparent", "rgba(38, 25, 20, 0.82)"]} style={styles.gradient} />
        <Animated.View pointerEvents="none" style={[styles.swipeOverlay, { opacity: imageOverlayOpacity }]} />
        <Animated.View
          pointerEvents="none"
          style={[styles.swipeStamp, styles.nextStamp, { opacity: nextStampOpacity, transform: [{ rotate: "-10deg" }] }]}
        >
          <Text style={[styles.swipeStampText, styles.nextStampText]}>NEXT</Text>
        </Animated.View>
        <Animated.View
          pointerEvents="none"
          style={[styles.swipeStamp, styles.previousStamp, { opacity: previousStampOpacity, transform: [{ rotate: "10deg" }] }]}
        >
          <Text style={[styles.swipeStampText, styles.previousStampText]}>BACK</Text>
        </Animated.View>
        <View style={styles.imageBadge}>
          <Text style={styles.imageBadgeText}>{fruit.family}</Text>
        </View>
        <Text style={styles.fruitName}>{fruit.name.toUpperCase()}</Text>
      </View>

      <View style={styles.infoSection}>
        <View style={styles.infoHeader}>
          <View style={styles.familyPill}>
            <Text style={styles.familyPillText}>{fruit.family} family</Text>
          </View>
          <Text style={styles.sectionTitle}>Nutrition Snapshot</Text>
        </View>
        <Pressable style={styles.playButton} onPress={speakFruitName}>
          <Text style={styles.playButtonLabel}>{isSpeaking ? "Stop" : "Play"}</Text>
        </Pressable>
        <View style={styles.statsRow}>
          <StatBox label="Calories" value={`${fruit.nutritions.calories} kcal`} icon="🔥" />
          <StatBox label="Carbs" value={`${fruit.nutritions.carbohydrates}g`} icon="🌾" />
          <StatBox label="Sugar" value={`${fruit.nutritions.sugar}g`} icon="🍭" />
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "100%",
    flex: 1,
    backgroundColor: "#FFF9F1",
    borderRadius: 34,
    shadowColor: "#7F5539",
    shadowOpacity: 0.18,
    shadowRadius: 24,
    elevation: 14,
    overflow: "hidden",
  },
  imageWrapper: { width: "100%", height: 300, justifyContent: "flex-end", backgroundColor: "#EADFD0" },
  image: { ...StyleSheet.absoluteFillObject },
  gradient: { ...StyleSheet.absoluteFillObject },
  swipeOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#1D3557",
  },
  swipeStamp: {
    position: "absolute",
    top: 34,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderWidth: 3,
    borderRadius: 14,
  },
  nextStamp: {
    left: 22,
    borderColor: "#A7F3D0",
    backgroundColor: "rgba(9, 83, 61, 0.18)",
  },
  previousStamp: {
    right: 22,
    borderColor: "#FBCFE8",
    backgroundColor: "rgba(131, 24, 67, 0.18)",
  },
  swipeStampText: {
    fontSize: 24,
    fontWeight: "900",
    letterSpacing: 2,
  },
  nextStampText: { color: "#D1FAE5" },
  previousStampText: { color: "#FCE7F3" },
  imageBadge: {
    position: "absolute",
    top: 18,
    right: 18,
    backgroundColor: "rgba(255, 248, 232, 0.88)",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
  },
  imageBadgeText: { fontSize: 12, fontWeight: "800", color: "#7F5539", textTransform: "uppercase", letterSpacing: 1 },
  fruitName: {
    color: "#FFF8E8",
    fontSize: 42,
    fontWeight: "900",
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 8,
    letterSpacing: 1.5,
  },
  playButton: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "center",
    backgroundColor: "#F4A261",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 30,
    marginBottom: 16,
    shadowColor: "#7F5539",
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
    gap: 8,
  },
  playButtonIcon: { fontSize: 22 },
  playButtonLabel: { color: "#FFF8E8", fontSize: 16, fontWeight: "800", letterSpacing: 0.5 },
  infoSection: { flex: 1, paddingHorizontal: 22, paddingTop: 8, paddingBottom: 20 },
  infoHeader: { marginBottom: 18 },
  familyPill: {
    alignSelf: "flex-start",
    backgroundColor: "#F4A261",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    marginBottom: 10,
  },
  familyPillText: { color: "#FFF8E8", fontSize: 12, fontWeight: "800", letterSpacing: 0.8, textTransform: "uppercase" },
  sectionTitle: { fontSize: 20, fontWeight: "800", color: "#1D3557" },
  statsRow: { flexDirection: "row", justifyContent: "space-between", gap: 10 },
  footerNote: {
    marginTop: 14,
    backgroundColor: "#FDEBD2",
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  footerNoteText: { color: "#7F5539", fontSize: 13, lineHeight: 18, fontWeight: "600" },
});
