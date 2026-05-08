import { useEffect, useState } from "react";
import { Image } from "react-native";

import { fetchFruitImage, fetchFruits } from "../services/fruitService";
import { Fruit } from "../types/fruit";

export default function useFruitExplorer() {
  const [fruits, setFruits] = useState<Fruit[]>([]);
  const [index, setIndex] = useState(0);
  const [imageCache, setImageCache] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [direction, setDirection] = useState<1 | -1>(1);

  useEffect(() => {
    const loadFruits = async () => {
      try {
        const data = await fetchFruits();
        setFruits(data);
      } catch (err) {
        console.error("Failed to load fruits:", err);
        setError("Failed to load fruits.");
      } finally {
        setLoading(false);
      }
    };

    loadFruits();
  }, []);

  useEffect(() => {
    const preloadImages = async () => {
      const currentFruit = fruits[index];
      if (!currentFruit) {
        return;
      }

      const fruitsToPreload = [fruits[index - 1], currentFruit, fruits[index + 1]].filter((fruit): fruit is Fruit => Boolean(fruit));
      const missingFruits = fruitsToPreload.filter((fruit) => !imageCache[fruit.name]);

      if (missingFruits.length === 0) {
        return;
      }

      try {
        const resolvedImages = await Promise.all(
          missingFruits.map(async (fruit) => {
            const nextImage = await fetchFruitImage(fruit.name);

            if (nextImage) {
              await Image.prefetch(nextImage);
            }

            return [fruit.name, nextImage] as const;
          })
        );

        setImageCache((currentCache) => ({
          ...currentCache,
          ...Object.fromEntries(resolvedImages),
        }));
      } catch (err) {
        console.error("Failed to load fruit image:", err);
      }
    };

    preloadImages();
  }, [fruits, imageCache, index]);

  const goToPrevious = () => {
    setDirection(-1);
    setIndex((currentIndex) => (currentIndex === 0 ? fruits.length - 1 : currentIndex - 1));
  };

  const goToNext = () => {
    setDirection(1);
    setIndex((currentIndex) => (currentIndex === fruits.length - 1 ? 0 : currentIndex + 1));
  };

  return {
    currentFruit: fruits[index],
    direction,
    error,
    fruits,
    goToNext,
    goToPrevious,
    image: fruits[index] ? imageCache[fruits[index].name] ?? "" : "",
    index,
    loading,
  };
}
