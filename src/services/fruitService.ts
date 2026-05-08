import { Fruit } from "../types/fruit";

const FRUITS_API_URL = "https://www.fruityvice.com/api/fruit/all";
const PIXABAY_API_KEY = "55767318-c6c90fcecadd8c3a04d157f43";

export const fetchFruits = async (): Promise<Fruit[]> => {
  const response = await fetch(FRUITS_API_URL);
  const fruits: Fruit[] = await response.json();
  return [...fruits].sort(() => Math.random() - 0.5);
};

export const fetchFruitImage = async (name: string): Promise<string> => {
  const query = encodeURIComponent(`${name} fruit`);
  const response = await fetch(`https://pixabay.com/api/?key=${PIXABAY_API_KEY}&q=${query}&image_type=photo`);
  const data = await response.json();
  return data.hits?.[0]?.webformatURL ?? "";
};
