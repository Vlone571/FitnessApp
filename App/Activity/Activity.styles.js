import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020617',
  },
  summary: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  summaryLabel: {
    color: '#94A3B8',
    fontSize: 14,
  },
  summaryValue: {
    color: '#22C55E',
    fontSize: 32,
    fontWeight: '700',
    marginTop: 4,
  },
  list: {
    padding: 16,
  },
  card: {
    backgroundColor: '#020617',
    borderWidth: 1,
    borderColor: '#1E293B',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
  },
  cardTitle: {
    color: '#E5E7EB',
    fontSize: 16,
    fontWeight: '500',
  },
  cardCalories: {
    color: '#94A3B8',
    marginTop: 4,
  },
  empty: {
    textAlign: 'center',
    color: '#64748B',
    marginTop: 32,
  },
});
