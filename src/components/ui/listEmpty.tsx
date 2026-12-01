import React from 'react';
import { SafeAreaView, Text, StyleSheet, Image } from 'react-native';
import { RouteType } from '../routes/RouteType';
import { useSelector } from 'react-redux';
import { RootState } from '../../store/store';
import Colors from '../../theme/colors';

type Props = RouteType<'listEmpty'>;

const ListEmpty: React.FC<Props> = ({ navigation, route }) => {
  const { statusCode } = useSelector((state: RootState) => state.products);
  return (
    <SafeAreaView style={styles.container}>
      <Image
        source={
          statusCode == 200
            ? require('../../assets/images/noData.png')
            : require('../../assets/images/badRequest.png')
        }
        style={{
          width: 300,
          height: 300,
          resizeMode: 'contain',
        }}
      />
      <Text
        style={{
          fontSize: 18,
          textAlign: 'center',
          color: Colors.INACTIVECOLOR,
          fontWeight: '700',
        }}
      >
        {statusCode == 200
          ? 'Herhangi bir veri bulunamadı !'
          : 'Lütfen daha sonra tekrar deneyiniz !'}
      </Text>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
});

export default ListEmpty;
