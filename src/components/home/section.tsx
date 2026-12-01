import React, { useState, useEffect } from 'react';
import { StyleSheet, FlatList, View } from 'react-native';
import SectionTitle from './sectionTitle';
import { getRequest } from '../../service/verbs';
import { PRODUCTS_URLS } from '../../service/urls';
import ProductCard from '../products/productCard';

const Section: React.FC<Props> = ({ section }) => {
  const [sectionData, setSectionData] = useState([]);
  const getSectionData = async () => {
    try {
      const params = {
        category: [section.category, section._id],
        limit: 4,
      };
      const response = await getRequest(params, PRODUCTS_URLS.PRODUCTS_URL);
      setSectionData(response.data.data);
    } catch (error) {}
  };
  useEffect(() => {
    getSectionData();
  }, []);
  if (sectionData.length <= 0) return null;
  return (
    <View style={styles.container}>
      <SectionTitle section={section} />
      <FlatList
        showsHorizontalScrollIndicator={false}
        horizontal
        data={sectionData}
        renderItem={({ item }) => <ProductCard product={item} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginVertical: 15,
  },
});

export default Section;
