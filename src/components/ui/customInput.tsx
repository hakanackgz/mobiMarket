import React from 'react';
import { View, Text, StyleSheet, TextInput } from 'react-native';
import { RouteType } from '../routes/RouteType';
import Colors from '../../theme/colors';

type Props = RouteType<'customInput'>;

const CustomInput: React.FC<Props> = props => {
  const { label, leftIcon,error } = props;
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.inputContainer}>
        {leftIcon}
        <TextInput {...props} style={styles.input} />
      </View>
      {error&&<Text style={styles.error}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
  },
  input: {
    backgroundColor: '#F1F1F1',
    paddingVertical: 16,
    paddingHorizontal: 10,
    fontSize: 16,
  },
  inputContainer: {
    flexDirection: 'row',
    backgroundColor: '#F1F1F1',
    alignItems: 'center',
    marginVertical: 7,
    paddingLeft:10,
    borderRadius:10

  },
  label: {
    fontWeight: '600',
  },
  error:{
    color:Colors.PRIMARY
  }
});

export default CustomInput;
