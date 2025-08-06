import {StyleSheet} from 'react-native';

const COLORS = {
  WRAPPER: '#FFFFFF',
  OVERLAY: 'rgba(0, 0, 0, 0.5)',
};

export const styles = StyleSheet.create({
  blur: {
    position: 'absolute',
    top: 0,
    right: 0,
    left: 0,
    bottom: 0,
  },
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    maxHeight: '95%',
    marginVertical: 'auto',
  },
  popup: {
    backgroundColor: COLORS.WRAPPER,
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
