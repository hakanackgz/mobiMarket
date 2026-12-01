import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { RouteType } from '../routes/RouteType';
import { AddCircle, MinusCirlce } from 'iconsax-react-nativejs';
import Colors from '../../theme/colors';

type Props = RouteType<'Count'>;

const Count: React.FC<Props> = ({ count,handleChangeCount }) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity
      onPress={()=>handleChangeCount(count-1)}
      >
        <MinusCirlce
          variant="Bold"
          color={Colors.WHITE}
          size={24}
          style={{ backgroundColor: 'black', borderRadius: 100 }}
        />
      </TouchableOpacity>
      <Text style={{ fontSize: 16, fontWeight: '600', marginHorizontal: 10 }}>
        {count}
      </Text>
      <TouchableOpacity
      onPress={()=>handleChangeCount(count+1)}
      >
        <AddCircle
          variant="Bold"
          color={Colors.BLACK}
          size={24}
          style={{ backgroundColor: 'white', borderRadius: 100 }}
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    backgroundColor: '#F2F2F2',
    paddingVertical: 10,
    paddingHorizontal: 5,
    borderRadius: 100,
  },
});

export default Count;
