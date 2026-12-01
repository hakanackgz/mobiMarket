import React from 'react';
import {
  SafeAreaView,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { RouteType } from '../routes/RouteType';
import Colors from '../../theme/colors';

type Props = RouteType<'customButton'>;

const CustomButton: React.FC<Props> = props => {
  const { left, title, pending } = props;
  return (
    <TouchableOpacity
      disabled={pending}
      {...props}
      style={[
        styles.container,
        {
          backgroundColor: pending ? Colors.INACTIVECOLOR : Colors.PRIMARY,
        },
      ]}
    >
      {left}
      <Text
          style={{
            fontSize: 18,
            color: Colors.WHITE,
            fontWeight: '500',
            marginLeft: 10,
          }}
        >
          {title}
        </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'space-around',
    flexDirection: 'row',
    padding: 15,
    paddingHorizontal: 30,
    borderRadius: 100,
    alignItems: 'center',
    marginVertical:5
  },
});

export default CustomButton;
