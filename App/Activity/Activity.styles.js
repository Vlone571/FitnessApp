import { StyleSheet, Platform } from 'react-native';

export default StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#020617',
  },
  summaryContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
  },

  tabBarButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '60%',
    backgroundColor: '#1E293B',
    borderRadius: 24,
    height: 76,
    alignItems: 'center',
    paddingHorizontal: 8,
  },

  tabButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#22C55E',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 4,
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


  tabButtonActive: {
    backgroundColor: '#10B981', // активная кнопка чуть ярче
  },

  summaryLabel: {
    color: '#94A3B8',
    fontSize: 14,
    fontWeight: '500',
  },

  summaryValue: {
    color: '#22C55E',
    fontSize: 32,
    fontWeight: '700',
    marginTop: 4,
  },

  list: {
    paddingTop: 16,
    paddingHorizontal: 16,
    paddingBottom: 32,
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E293B', // чуть светлее, чтобы отделялось от фона
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,

    // Тень iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,

    // Тень Android
    elevation: 6,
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
    fontSize: 18,
    fontWeight: '600',
  },
  cardCalories: {
    color: '#94A3B8',
    marginTop: 4,
    fontSize: 14,
  },
  empty: {
    textAlign: 'center',
    color: '#64748B',
    marginTop: 32,
    fontSize: 16,
  },
  pieContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});
