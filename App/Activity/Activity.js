import React, { useState, useMemo } from 'react';
import { View, Text, FlatList, TouchableOpacity, StatusBar, Alert, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Calendar, WeekCalendar, CalendarProvider, LocaleConfig } from 'react-native-calendars';
import { Ionicons } from '@expo/vector-icons';
import { ProgressChart } from 'react-native-chart-kit';
import styles from './Activity.styles';
import AddModal from './AddModal';
import { useFood } from '../../src/FoodContext';

/* ===== ЛОКАЛИЗАЦИЯ ===== */
LocaleConfig.locales['ru'] = {
  monthNames: [
    'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
    'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
  ],
  monthNamesShort: ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн',
    'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'],
  dayNames: ['Воскресенье', 'Понедельник', 'Вторник',
    'Среда', 'Четверг', 'Пятница', 'Суббота'],
  dayNamesShort: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'],
};
LocaleConfig.defaultLocale = 'ru';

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
  const { data, addEntry, removeEntry, toggleEntryCompleted, settings, getWater } = useFood();
  const [selectedDate, setSelectedDate] = useState(today);
  const [calendarMode, setCalendarMode] = useState('week');
  const [viewMode, setViewMode] = useState('list');
  const [isModalVisible, setModalVisible] = useState(false);

  const entries = data[selectedDate] || [];

  const countedEntries = entries.filter(e =>
    e.completed === undefined || e.completed === true
  );

  const totalCalories = countedEntries.reduce((sum, e) => sum + e.calories, 0);
  const totalMacros = countedEntries.reduce(
    (acc, e) => {
      acc.protein += e.protein || 0;
      acc.fat += e.fat || 0;
      acc.carbs += e.carbs || 0;
      return acc;
    },
    { protein: 0, fat: 0, carbs: 0 }
  );

  const screenWidth = Dimensions.get('window').width;
  const waterForSelectedDate = getWater(selectedDate) || 0;

  const dataMacros = {
    labels: ['Белки', 'Жиры', 'Углеводы'],
    data: [
      Math.min(totalMacros.protein / ((settings && settings.protein) || 138), 1),
      Math.min(totalMacros.fat / ((settings && settings.fat) || 76), 1),
      Math.min(totalMacros.carbs / ((settings && settings.carbs) || 378), 1),
    ],
    colors: ['#22C55E', '#F59E0B', '#3B82F6']
  };

  const chartConfig = {
    backgroundGradientFrom: 'transparent',
    backgroundGradientTo: 'transparent',
    backgroundGradientFromOpacity: 0,
    backgroundGradientToOpacity: 0,
    color: (opacity = 1) => `rgba(34, 197, 94, ${opacity})`,
    strokeWidth: 12,
  };

  const handleAddEntry = (entry) => {
    addEntry(selectedDate, entry);
  };

  const confirmDelete = (item) => {
    Alert.alert(
      'Удалить запись',
      `Вы уверены, что хотите удалить ${item.type}?`,
      [
        { text: 'Отмена', style: 'cancel' },
        {
          text: 'Удалить',
          style: 'destructive',
          onPress: () => removeEntry(selectedDate, item.id),
        },
      ]
    );
  };

  const markedDates = useMemo(() => {
    let marked = {};
    Object.keys(data).forEach((date) => {
      const dayEntries = data[date] || [];
      if (dayEntries.length === 0) return;

      // В маркировке календаря тоже считаем только выполненные/ручные
      const dayCalories = dayEntries
        .filter(e => e.completed === undefined || e.completed === true)
        .reduce((sum, item) => sum + item.calories, 0);

      const goalCalories = (settings && settings.calories) || 2751;
      const isGoalReached = dayCalories >= goalCalories * 0.9;
      marked[date] = {
        marked: true,
        dotColor: isGoalReached ? '#22C55E' : '#94A3B8',
      };
    });
    marked[selectedDate] = {
      ...marked[selectedDate],
      selected: true,
      selectedColor: '#22C55E',
      selectedTextColor: '#020617',
    };
    return marked;
  }, [data, selectedDate, settings]);

  // ─── Карточка приёма пищи ─────────────────────────────────────────────────
  const renderEntry = ({ item }) => {
    const isGenerated = item.completed !== undefined; // сгенерированная запись
    const isCompleted = !!item.completed;

    return (
      <TouchableOpacity
        onLongPress={() => confirmDelete(item)}
        activeOpacity={0.85}
        style={[
          styles.card,
          isCompleted && {
            opacity: 0.65,
            borderColor: '#22C55E',
            borderWidth: 1,
          },
        ]}
      >
        <View style={[styles.cardIndicator, { backgroundColor: item.color }]} />

        <View style={{ flex: 1 }}>
          <Text style={[
            styles.cardTitle,
            isCompleted && { textDecorationLine: 'line-through', color: '#94A3B8' }
          ]}>
            {item.dish || item.name || item.type}
          </Text>
          <Text style={styles.cardCalories}>
            {item.type} · {item.calories} kcal
          </Text>
          <View style={{ flexDirection: 'row', gap: 8, marginTop: 4 }}>
            <Text style={styles.macroText}>Б: {item.protein || 0} г</Text>
            <Text style={styles.macroText}>Ж: {item.fat || 0} г</Text>
            <Text style={styles.macroText}>У: {item.carbs || 0} г</Text>
          </View>
        </View>

        {/* Кнопка выполнения — только у сгенерированных записей */}
        {isGenerated && (
          <TouchableOpacity
            onPress={() => toggleEntryCompleted(selectedDate, item.id)}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            style={{
              width: 36,
              height: 36,
              borderRadius: 18,
              backgroundColor: isCompleted ? '#22C55E' : '#1E293B',
              borderWidth: 2,
              borderColor: isCompleted ? '#22C55E' : '#334155',
              alignItems: 'center',
              justifyContent: 'center',
              marginLeft: 8,
            }}
          >
            <Ionicons
              name={isCompleted ? 'checkmark' : 'checkmark-outline'}
              size={20}
              color={isCompleted ? '#020617' : '#475569'}
            />
          </TouchableOpacity>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor="#020617" />

      <CalendarProvider date={selectedDate} onDateChanged={setSelectedDate}>
        <View style={styles.container}>

          {/* ===== Переключение Неделя / Месяц ===== */}
          <View style={styles.calendarToggle}>
            <TouchableOpacity
              style={[styles.calendarToggleButton, calendarMode === 'week' && styles.calendarToggleActive]}
              onPress={() => setCalendarMode('week')}
            >
              <Text style={[styles.calendarToggleText, calendarMode === 'week' && styles.calendarToggleTextActive]}>
                Неделя
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.calendarToggleButton, calendarMode === 'month' && styles.calendarToggleActive]}
              onPress={() => setCalendarMode('month')}
            >
              <Text style={[styles.calendarToggleText, calendarMode === 'month' && styles.calendarToggleTextActive]}>
                Месяц
              </Text>
            </TouchableOpacity>
          </View>

          {/* ===== Календарь ===== */}
          <View style={styles.calendarWrapper}>
            {calendarMode === 'month' ? (
              <Calendar
                onDayPress={(day) => setSelectedDate(day.dateString)}
                markedDates={markedDates}
                theme={calendarTheme}
                markingType={'dot'}
              />
            ) : (
              <WeekCalendar
                firstDay={1}
                onDayPress={(day) => setSelectedDate(day.dateString)}
                markedDates={markedDates}
                theme={calendarTheme}
              />
            )}
          </View>

          {/* ===== Сводка калорий ===== */}
          <View style={[styles.summaryContainer, { marginTop: calendarMode === 'month' ? '0' : '16' }]}>
            <View>
              <Text style={styles.summaryLabel}>Всего за день</Text>
              <Text style={styles.summaryValue}>
                {totalCalories} / {(settings && settings.calories) || 2751} kcal
              </Text>
            </View>
            <View style={styles.tabBarButtons}>
              <View style={styles.toggleWrapper}>
                <TouchableOpacity
                  style={[styles.toggleButton, viewMode === 'pie' && styles.toggleButtonActive]}
                  onPress={() => setViewMode('pie')}
                >
                  <Ionicons name="pie-chart" size={20} color={viewMode === 'pie' ? '#020617' : '#94A3B8'} />
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.toggleButton, viewMode === 'list' && styles.toggleButtonActive]}
                  onPress={() => setViewMode('list')}
                >
                  <Ionicons name="list" size={20} color={viewMode === 'list' ? '#020617' : '#94A3B8'} />
                </TouchableOpacity>
              </View>
              <TouchableOpacity style={styles.tabButton} onPress={() => setModalVisible(true)}>
                <Ionicons name="add" size={24} color="#020617" />
              </TouchableOpacity>
            </View>
          </View>

          {/* ===== Вода ===== */}
          {calendarMode !== 'month' && (
            <View style={[styles.summaryContainer, { marginTop: 8 }]}>
              <Text style={styles.summaryLabel}>Выпито воды</Text>
              <Text style={styles.summaryValue}>
                {waterForSelectedDate} / {(settings && settings.water) || 2400} мл
              </Text>
            </View>
          )}

          {/* ===== Контент: список или диаграмма ===== */}
          {viewMode === 'list' ? (
            <View style={{ maxHeight: calendarMode === 'month' ? '33%' : '60%', flexGrow: 0 }}>
              <FlatList
                data={entries}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.list}
                ListEmptyComponent={<Text style={styles.empty}>Нет записей за этот день</Text>}
                renderItem={renderEntry}
              />
            </View>
          ) : (
            <View style={[styles.pieContainer, {
              maxHeight: calendarMode === 'month' ? '33%' : '60%',
              marginTop: calendarMode === 'month' ? '7' : '0'
            }]}>
              {entries.length > 0 ? (
                <>
                  <ProgressChart
                    data={dataMacros}
                    width={screenWidth}
                    height={340}
                    strokeWidth={34}
                    radius={34}
                    chartConfig={chartConfig}
                    hideLegend={true}
                    withCustomBarColorFromData
                  />
                  {calendarMode !== 'month' && (
                    <View style={styles.informationBar}>
                      <View style={{ alignItems: 'center', marginHorizontal: 15 }}>
                        <View style={{ width: 12, height: 12, backgroundColor: '#22C55E', borderRadius: 6, marginBottom: 4 }} />
                        <Text style={{ fontSize: 16, color: '#E5E7EB' }}>Белки</Text>
                        <Text style={{ fontSize: 12, color: '#E5E7EB' }}>
                          {totalMacros.protein}/{(settings && settings.protein) || 138}
                        </Text>
                      </View>
                      <View style={{ alignItems: 'center' }}>
                        <View style={{ width: 12, height: 12, backgroundColor: '#F59E0B', borderRadius: 6, marginBottom: 4 }} />
                        <Text style={{ fontSize: 16, color: '#E5E7EB' }}>Жиры</Text>
                        <Text style={{ fontSize: 12, color: '#E5E7EB' }}>
                          {totalMacros.fat}/{(settings && settings.fat) || 76}
                        </Text>
                      </View>
                      <View style={{ alignItems: 'center' }}>
                        <View style={{ width: 12, height: 12, backgroundColor: '#3B82F6', borderRadius: 6, marginBottom: 4 }} />
                        <Text style={{ fontSize: 16, color: '#E5E7EB' }}>Углеводы</Text>
                        <Text style={{ fontSize: 12, color: '#E5E7EB' }}>
                          {totalMacros.carbs}/{(settings && settings.carbs) || 378}
                        </Text>
                      </View>
                    </View>
                  )}
                </>
              ) : (
                <Text style={styles.empty}>Нет данных для диаграммы</Text>
              )}
            </View>
          )}

        </View>
      </CalendarProvider>

      <AddModal
        visible={isModalVisible}
        onClose={() => setModalVisible(false)}
        date={selectedDate}
        onAddEntry={handleAddEntry}
      />
    </SafeAreaView>
  );
}