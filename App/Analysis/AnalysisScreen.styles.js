import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#020617',
  },

  container: {
    flex: 1,
    paddingHorizontal: 16,
  },

  /* ===== Header ===== */
  header: {
    marginTop: 16,
    marginBottom: 24,
  },

  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#E5E7EB',
  },

  subtitle: {
    marginTop: 6,
    fontSize: 16,
    color: '#94A3B8',
  },

  /* ===== Upload ===== */
  uploadCard: {
    backgroundColor: '#020617',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#1E293B',
    paddingVertical: 32,
    alignItems: 'center',
    marginBottom: 24,
  },

  uploadTitle: {
    marginTop: 12,
    fontSize: 18,
    fontWeight: '600',
    color: '#E5E7EB',
  },

  uploadSubtitle: {
    marginTop: 6,
    fontSize: 14,
    color: '#94A3B8',
    textAlign: 'center',
  },

  /* ===== Preview ===== */
  previewCard: {
    backgroundColor: '#020617',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#1E293B',
    overflow: 'hidden',
    marginBottom: 24,
  },

  previewImage: {
    width: '100%',
    height: 180,
  },

  previewLabel: {
    padding: 12,
    textAlign: 'center',
    color: '#94A3B8',
  },

  /* ===== Result ===== */
  resultContainer: {
    backgroundColor: '#020617',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#1E293B',
    padding: 16,
  },

  resultTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#E5E7EB',
    marginBottom: 16,
  },

  foodRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },

  foodName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#E5E7EB',
  },

  foodWeight: {
    fontSize: 16,
    color: '#94A3B8',
  },

  macrosRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },

  macroCard: {
    flex: 1,
    backgroundColor: '#020617',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1E293B',
    paddingVertical: 12,
    alignItems: 'center',
    marginHorizontal: 4,
  },

  macroValue: {
    fontSize: 18,
    fontWeight: '600',
    color: '#22C55E',
  },

  macroLabel: {
    marginTop: 4,
    fontSize: 14,
    color: '#94A3B8',
  },

  caloriesCard: {
    backgroundColor: '#020617',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1E293B',
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },

  caloriesLabel: {
    fontSize: 16,
    color: '#94A3B8',
  },

  caloriesValue: {
    fontSize: 18,
    fontWeight: '600',
    color: '#E5E7EB',
  },

  /* ===== Button ===== */
  addButton: {
    backgroundColor: '#22C55E',
    borderRadius: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },

  addButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#020617',
  },
});
