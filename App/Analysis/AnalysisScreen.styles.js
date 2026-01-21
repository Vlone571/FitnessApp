import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  safeArea: {
    flex: 1,
    paddingHorizontal: 16,
    backgroundColor: '#020617',
  },

  /* ===== Header ===== */
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#94A3B8',
  },

  subtitle: {
    marginTop: 6,
    fontSize: 16,
    color: '#94A3B8',
  },
  /* ===== Preview ===== */
  previewCard: {
    width: '100%',
    height: 300,
    backgroundColor: '#020617',
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#1E293B',
    overflow: 'hidden',
    marginVertical: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },

  previewImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },

  /* ===== Upload ===== */
  uploadCard: {
    backgroundColor: '#020617',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#1E293B',
    padding: 16,
    marginBottom: 16,
  },

  uploadButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },

  uploadIconButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    marginHorizontal: 4,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#1E293B',
    backgroundColor: '#1E293B',
  },

  uploadIconText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#94A3B8',
  },

  analysisButton: {
    height: 48,
    borderRadius: 16,
    backgroundColor: '#22C55E',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },

  uploadSubtitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#020617',
  },
  /* ===== Warning ===== */
  warningCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    padding: 14,
    borderRadius: 20,
    gap: 8,
  },

  warningText: {
    color: '#94A3B8',
    fontSize: 18,
    fontWeight: '500',
    flex: 1,
  },
});
