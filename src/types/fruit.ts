export interface FruitNutrition {
  calories: number;
  carbohydrates: number;
  sugar: number;
}

export interface Fruit {
  name: string;
  family: string;
  nutritions: FruitNutrition;
}
