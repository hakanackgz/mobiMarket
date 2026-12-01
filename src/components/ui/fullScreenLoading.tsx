import React from 'react';
import { Modal, StyleSheet, View } from 'react-native';
import { RouteType } from '../routes/RouteType';
import Colors from '../../theme/colors';
import { screenWidth } from '../../utils/constanst';
import Spinner from './spinner';

type Props = RouteType<'fullScreenLoading'>;

const FullScreenLoading: React.FC<Props> = ({visible }) => {
  return (
    <Modal
      animationType="fade"
      transparent
      visible={visible}
      style={styles.container}
    >
      <View
        style={{
          flex: 1,
          backgroundColor: 'rgba(0,0,0,0.2)',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <View
          style={{
            width: screenWidth * 0.4,
            backgroundColor: Colors.WHITE,
            borderRadius: 10,
            height: screenWidth * 0.4,
            padding: 10,
          }}
        >
          <Spinner />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
});

export default FullScreenLoading;
