import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  tabBar: {
    backgroundColor: '#1E293B',
    borderRadius: 24,
    height: 76,
    marginBottom: 16,
    marginHorizontal: 16,
    position: 'absolute',
    paddingTop: 12,
    borderTopWidth: 0,
  },

  iconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 4,
    marginBottom: 8,
  },

  iconFocused: {
    backgroundColor: '#22C55E',
  },

  label: {
    marginTop: 6,
    fontSize: 12,
    fontWeight: '500',
  },
});
