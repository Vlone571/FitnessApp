import { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Calendar,
  WeekCalendar,
  CalendarProvider,
  LocaleConfig,
} from 'react-native-calendars';
import { Ionicons } from '@expo/vector-icons';

import styles from './Activity.styles';
import AddModal from './AddModal';

/* ===== ЛОКАЛИЗАЦИЯ ===== */
LocaleConfig.locales['ru'] = {
  monthNames: [
    'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
    'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
  ],
  monthNamesShort: [
    'Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн',
    'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'
  ],
  dayNames: [
    'Воскресенье', 'Понедельник', 'Вторник',
    'Среда', 'Четверг', 'Пятница', 'Суббота'
  ],
  dayNamesShort: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'],
};
LocaleConfig.defaultLocale = 'ru';

/* ===== MOCK DATA ===== */
const DATA = {
  '2026-01-10': [
    { id: '1', title: 'Завтрак', calories: 450 },
    { id: '2', title: 'Обед', calories: 720 },
  ],
  '2026-01-11': [
    { id: '1', title: 'Ужин', calories: 600 },
  ],
  '2026-01-05': [
    { id: '1', title: 'Перекус', calories: 200 },
    { id: '2', title: 'Обед', calories: 800 },
    { id: '3', title: 'Ужин', calories: 550 },
  ],
};

/* ===== THEME ===== */
const calendarTheme = {
  backgroundColor: '#020617',
  calendarBackground: '#020617',
  dayTextColor: '#E5E7EB',
  monthTextColor: '#E5E7EB',
  arrowColor: '#22C55E',
  todayTextColor: '#22C55E',
  selectedDayBackgroundColor: '#22C55E',
  selectedDayTextColor: '#020617',
  textDisabledColor: '#334155',
  textDayFontSize: 13,
  textMonthFontSize: 16,
  textDayHeaderFontSize: 12,
};

export default function Activity() {
  const today = new Date().toISOString().split('T')[0];

  const [selectedDate, setSelectedDate] = useState(today);
  const [calendarMode, setCalendarMode] = useState('week'); // week | month
  const [viewMode, setViewMode] = useState('list'); // list | pie
  const [isModalVisible, setModalVisible] = useState(false);

  const entries = DATA[selectedDate] || [];
  const totalCalories = entries.reduce((sum, item) => sum + item.calories, 0);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor="#020617" />

      <CalendarProvider date={selectedDate} onDateChanged={setSelectedDate}>
        <View style={styles.container}>

          {/* ===== Переключение Неделя / Месяц ===== */}
          <View style={styles.calendarToggle}>
            <TouchableOpacity
              style={[
                styles.calendarToggleButton,
                calendarMode === 'week' && styles.calendarToggleActive,
              ]}
              onPress={() => setCalendarMode('week')}
            >
              <Text
                style={[
                  styles.calendarToggleText,
                  calendarMode === 'week' && styles.calendarToggleTextActive,
                ]}
              >
                Неделя
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.calendarToggleButton,
                calendarMode === 'month' && styles.calendarToggleActive,
              ]}
              onPress={() => setCalendarMode('month')}
            >
              <Text
                style={[
                  styles.calendarToggleText,
                  calendarMode === 'month' && styles.calendarToggleTextActive,
                ]}
              >
                Месяц
              </Text>
            </TouchableOpacity>
          </View>

          {/* ===== Календарь ===== */}
          <View style={styles.calendarWrapper}>
            {calendarMode === 'month' ? (
              <Calendar
                onDayPress={(day) => setSelectedDate(day.dateString)}
                markedDates={{
                  [selectedDate]: { selected: true },
                }}
                theme={calendarTheme}
              />
            ) : (
              <WeekCalendar
                firstDay={1}
                onDayPress={(day) => setSelectedDate(day.dateString)}
                markedDates={{
                  [selectedDate]: { selected: true },
                }}
                theme={calendarTheme}
              />
            )}
          </View>

          {/* ===== Сводка ===== */}
          <View style={styles.summaryContainer}>
            <View>
              <Text style={styles.summaryLabel}>Всего за день</Text>
              <Text style={styles.summaryValue}>{totalCalories} kcal</Text>
            </View>

            <View style={styles.tabBarButtons}>
              <View style={styles.toggleWrapper}>
                <TouchableOpacity
                  style={[
                    styles.toggleButton,
                    viewMode === 'pie' && styles.toggleButtonActive,
                  ]}
                  onPress={() => setViewMode('pie')}
                >
                  <Ionicons
                    name="pie-chart"
                    size={20}
                    color={viewMode === 'pie' ? '#020617' : '#94A3B8'}
                  />
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.toggleButton,
                    viewMode === 'list' && styles.toggleButtonActive,
                  ]}
                  onPress={() => setViewMode('list')}
                >
                  <Ionicons
                    name="list"
                    size={20}
                    color={viewMode === 'list' ? '#020617' : '#94A3B8'}
                  />
                </TouchableOpacity>
              </View>

              <TouchableOpacity
                style={styles.tabButton}
                onPress={() => setModalVisible(true)}
              >
                <Ionicons name="add" size={24} color="#020617" />
              </TouchableOpacity>
            </View>
          </View>

          {/* ===== Контент ===== */}
          {viewMode === 'list' ? (
            <FlatList
              data={entries}
              keyExtractor={(item) => item.id}
              contentContainerStyle={styles.list}
              ListEmptyComponent={
                <Text style={styles.empty}>Нет записей за этот день</Text>
              }
              renderItem={({ item }) => (
                <View style={styles.card}>
                  <View style={styles.cardIndicator} />
                  <View>
                    <Text style={styles.cardTitle}>{item.title}</Text>
                    <Text style={styles.cardCalories}>
                      {item.calories} kcal
                    </Text>
                  </View>
                </View>
              )}
            />
          ) : (
            <View style={styles.pieContainer}>
              <Text style={styles.empty}>Диаграмма (в разработке)</Text>
            </View>
          )}
        </View>
      </CalendarProvider>

      <AddModal
        visible={isModalVisible}
        onClose={() => setModalVisible(false)}
        date={selectedDate}
        onAddEntry={(entry) => {
          // Добавляем запись в DATA (или в стейт)
          if (!DATA[entry.date]) DATA[entry.date] = [];
          DATA[entry.date].push({ id: Date.now().toString(), title: entry.title, calories: entry.calories });
        }}
      />

    </SafeAreaView>
  );
}
