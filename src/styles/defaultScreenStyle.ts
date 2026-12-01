import { StyleSheet } from 'react-native';
import Colors from '../theme/colors';

const defaultScreenStyle = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.WHITE,
    paddingHorizontal: 10,
  },
  safeAreaView: {
    flex: 1,
    backgroundColor: Colors.WHITE,
  },
});

export { defaultScreenStyle };
