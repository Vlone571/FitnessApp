// nutritionCalculator.js
import { defaultSettings } from './userSettings';

export function calculateDailyCalories(settings) {
  let { weight, height, age, gender, activityLevel, goal } = settings;

  // Базовый расчет калорий по формуле Миффлина-Сан Жеора
  let bmr;
  if (gender === 'Мужской') {
    bmr = 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    bmr = 10 * weight + 6.25 * height - 5 * age - 161;
  }

  // Множитель по уровню активности
  const activityMultipliers = {
    'Низкий': 1.2,
    'Средний': 1.55,
    'Высокий': 1.725
  };
  let calories = bmr * (activityMultipliers[activityLevel] || 1.55);

  // Корректировка по цели
  if (goal === 'Диета') calories -= 500;
  if (goal === 'Набор веса') calories += 500;

  // Обновляем defaultSettings
  defaultSettings.calories = Math.round(calories);

  return Math.round(calories);
}

export function calculateWater(settings) {
  // Вода в мл: 30 мл на кг веса
  const water = settings.weight * 30;
  defaultSettings.water = Math.round(water); // сохраняем в defaultSettings
  return Math.round(water);
}

export function calculateMacros(settings) {
  // Пропорции: белки 20%, жиры 25%, углеводы 55% от калорий
  const calories = defaultSettings.calories || 2300;
  const protein = Math.round((calories * 0.2) / 4); // 4 ккал на 1 г белка
  const fat = Math.round((calories * 0.25) / 9);    // 9 ккал на 1 г жира
  const carbs = Math.round((calories * 0.55) / 4);  // 4 ккал на 1 г углеводов

  defaultSettings.protein = protein;
  defaultSettings.fat = fat;
  defaultSettings.carbs = carbs;

  return { protein, fat, carbs };
}
