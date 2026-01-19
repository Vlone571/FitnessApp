import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#020617',
  },

  container: {
    flex: 1,
  },

  /* ===== Календарь ===== */
  calendarWrapper: {
    overflow: 'hidden',
    backgroundColor: '#020617',
  },

  calendarToggle: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 8,
    backgroundColor: '#1E293B',
    borderRadius: 20,
    padding: 4,
    borderWidth: 1,
    borderColor: '#334155',
  },

  calendarToggleButton: {
    flex: 1,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 16,
  },

  calendarToggleActive: {
    backgroundColor: '#22C55E',
  },

  calendarToggleText: {
    color: '#94A3B8',
    fontSize: 14,
    fontWeight: '500',
  },

  calendarToggleTextActive: {
    color: '#020617',
    fontWeight: '600',
  },

  /* ===== Сводка ===== */
  summaryContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginTop: 16,
  },

  summaryLabel: {
    color: '#94A3B8',
    fontSize: 18,
    fontWeight: '500',
  },

  summaryValue: {
    color: '#22C55E',
    fontSize: 26,
    fontWeight: '700',
    marginTop: 4,
  },

  tabBarButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    borderRadius: 24,
    paddingHorizontal: 8,
    height: 56,
  },

  tabButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#22C55E',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },

  toggleWrapper: {
    flexDirection: 'row',
    backgroundColor: '#334155',
    borderRadius: 22,
    overflow: 'hidden',
  },

  toggleButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },

  toggleButtonActive: {
    backgroundColor: '#22C55E',
  },

  /* ===== Список ===== */
  list: {
    marginTop: 10,
    paddingHorizontal: 16,
    paddingTop: 5,
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },

  cardIndicator: {
    width: 8,
    height: 48,
    borderRadius: 4,
    backgroundColor: '#22C55E',
    marginRight: 16,
  },

  cardTitle: {
    color: '#E5E7EB',
    fontSize: 16,
    fontWeight: '600',
  },
  macroText: {
    fontSize: 12,
    color: '#E5E7EB',
  },
  cardCalories: {
    color: '#94A3B8',
    marginTop: 4,
  },

  empty: {
    textAlign: 'center',
    color: '#64748B',
    marginTop: 32,
    fontSize: 16,
  },
  /* 8 */
  pieContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10
  },
  informationBar: {
    width: '80%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: '#1E293B',
    borderRadius: 24,
    marginTop: 8,
    alignItems: 'center',
    height: 70
  },
});
