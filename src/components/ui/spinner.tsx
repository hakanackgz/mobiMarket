import React from 'react';
import {
  SafeAreaView,
  Text,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import Colors from '../../theme/colors';

const Spinner: React.FC = () => {
  return (
    <SafeAreaView style={styles.container}>
      <ActivityIndicator size={'large'} color={Colors.INACTIVECOLOR} />
      <Text style={styles.text}>Yükleniyor ...</Text>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  text: {
    fontSize: 14,
    marginTop: 15,
  },
});

export default Spinner;
