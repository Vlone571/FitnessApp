import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import styles from './AnalysisScreen.styles';

export default function AnalysisScreen() {
  const hasResult = true; // ⬅️ временно, для показа UI результата

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.container}>

        {/* ===== Header ===== */}
        <View style={styles.header}>
          <Text style={styles.title}>Анализ еды</Text>
          <Text style={styles.subtitle}>
            Загрузите фото блюда — ИИ определит состав
          </Text>
        </View>

        {/* ===== Upload Card ===== */}
        <TouchableOpacity style={styles.uploadCard}>
          <Ionicons name="camera-outline" size={36} color="#22C55E" />
          <Text style={styles.uploadTitle}>Загрузить фото</Text>
          <Text style={styles.uploadSubtitle}>
            Сделайте фото или выберите из галереи
          </Text>
        </TouchableOpacity>

        {/* ===== Preview ===== */}
        <View style={styles.previewCard}>
          <Image
            source={{ uri: 'https://via.placeholder.com/300x200' }}
            style={styles.previewImage}
          />
          <Text style={styles.previewLabel}>Фото блюда</Text>
        </View>

        {/* ===== Result ===== */}
        {hasResult && (
          <View style={styles.resultContainer}>
            <Text style={styles.resultTitle}>Результат анализа</Text>

            <View style={styles.foodRow}>
              <Text style={styles.foodName}>Куриная грудка</Text>
              <Text style={styles.foodWeight}>150 г</Text>
            </View>

            <View style={styles.macrosRow}>
              <View style={styles.macroCard}>
                <Text style={styles.macroValue}>31 г</Text>
                <Text style={styles.macroLabel}>Белки</Text>
              </View>
              <View style={styles.macroCard}>
                <Text style={styles.macroValue}>3 г</Text>
                <Text style={styles.macroLabel}>Жиры</Text>
              </View>
              <View style={styles.macroCard}>
                <Text style={styles.macroValue}>0 г</Text>
                <Text style={styles.macroLabel}>Углеводы</Text>
              </View>
            </View>

            <View style={styles.caloriesCard}>
              <Text style={styles.caloriesLabel}>Калории</Text>
              <Text style={styles.caloriesValue}>165 kcal</Text>
            </View>

            <TouchableOpacity style={styles.addButton}>
              <Ionicons name="add" size={20} color="#020617" />
              <Text style={styles.addButtonText}>Добавить в дневник</Text>
            </TouchableOpacity>
          </View>
        )}

      </View>
    </SafeAreaView>
  );
}
