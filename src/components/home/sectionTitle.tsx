import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { RouteType } from '../routes/RouteType';
import Colors from '../../theme/colors';
import { useNavigation } from '@react-navigation/native';
import { PRODUCTSROUTES } from '../../utils/routes';

type Props = RouteType<'sectionTitle'>;

const SectionTitle: React.FC<Props> = ({ section }) => {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{section.name}</Text>
      <TouchableOpacity
        onPress={() =>
          navigation.navigate(PRODUCTSROUTES.PRODUCTS, { category: section })
        }
      >
        <Text style={styles.seeAll}>See All</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    margin: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
  },
  seeAll: {
    fontSize: 14,
    color: Colors.PRIMARY,
  },
});

export default SectionTitle;
