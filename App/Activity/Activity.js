import { useState } from 'react';
import { View, Text, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Calendar,
  CalendarProvider,
} from 'react-native-calendars';

import styles from './Activity.styles';

const DATA = {
  '2026-01-10': [
    { id: '1', title: 'Завтрак', calories: 450 },
    { id: '2', title: 'Обед', calories: 720 },
  ],
  '2026-01-11': [
    { id: '1', title: 'Ужин', calories: 600 },
  ],
};

export default function Activity() {
  const today = new Date().toISOString().split('T')[0];
  const [selectedDate, setSelectedDate] = useState(today);

  const entries = DATA[selectedDate] || [];
  const totalCalories = entries.reduce(
    (sum, item) => sum + item.calories,
    0
  );

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right', 'bottom']}>
      <CalendarProvider
        date={selectedDate}
        onDateChanged={setSelectedDate}
      >
        {/* Календарь */}
        <Calendar
          markedDates={{
            [selectedDate]: { selected: true },
          }}
          onDayPress={(day) => setSelectedDate(day.dateString)}
          theme={{
            backgroundColor: '#020617',
            calendarBackground: '#020617',
            dayTextColor: '#E5E7EB',
            monthTextColor: '#E5E7EB',
            arrowColor: '#22C55E',
            todayTextColor: '#22C55E',
            selectedDayBackgroundColor: '#22C55E',
            selectedDayTextColor: '#020617',
            textDisabledColor: '#334155',
          }}
        />
      </CalendarProvider>

      {/* Сводка */}
      <View style={styles.summary}>
        <Text style={styles.summaryLabel}>Всего за день</Text>
        <Text style={styles.summaryValue}>
          {totalCalories} kcal
        </Text>
      </View>

      {/* Список */}
      <FlatList
        data={entries}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Нет записей за этот день
          </Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardCalories}>
              {item.calories} kcal
            </Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}
