import React from 'react';
import { Modal, Text, StyleSheet, View } from 'react-native';
import { RouteType } from '../routes/RouteType';
import { screenHeight, screenWidth } from '../../utils/constanst';
import Colors from '../../theme/colors';
import { CloseCircle, InfoCircle, TickCircle } from 'iconsax-react-nativejs';
import CustomButton from './customButton';


type Props = RouteType<'customModal'>;

const CustomModal: React.FC<Props> = ({
modalValues,
primaryOnPress,
secondaryOnPress
}) => {
  const getIcon = () => {
    switch (modalValues.status) {
      case 'success':
        return <TickCircle size={70} variant="Bold" color={Colors.SUCCESS} />;
      case 'error':
        return <CloseCircle size={70} variant="Bold" color={Colors.PRIMARY} />;
      case 'ınfo':
        return <InfoCircle size={70} variant="Bold" color={Colors.INFO} />;

      default:
        return <InfoCircle size={70} variant="Bold" color={Colors.INFO} />;
    }
  };
  return (
    <Modal
      style={styles.container}
      transparent
      visible={modalValues.visible}
      animationType="fade"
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
            width: screenWidth * 0.85,
            backgroundColor: Colors.WHITE,
            borderRadius: 10,
            height: screenHeight * 0.5,
            padding: 10,
          }}
        >
          <View
            style={{
              justifyContent: 'flex-end',
              alignItems: 'center',
              flex: 1,
              paddingVertical:20
            }}
          >
            <View
              style={{
                backgroundColor: Colors.SOFTGRAY,
                padding: 10,
                borderRadius: 100,
              }}
            >
              {getIcon()}
            </View>
          </View>
          <View
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              flex: 1,
              padding: 10,
            }}
          >
            <Text
              style={{
                fontSize: 18,
                fontWeight: '600',
              }}
            >
              {modalValues.title}
            </Text>
            <Text
              style={{
                textAlign: 'center',
                marginTop: 10,
                fontSize: 16,
                color: Colors.INACTIVECOLOR,
              }}
            >
            {modalValues.description}
            </Text>
          </View>
          <View
            style={{
              flex: 2,
              padding: 10,
              justifyContent: 'flex-end',
            }}
          >
            <CustomButton 
            onPress={primaryOnPress}
            title={modalValues.primaryTitle} />
            <CustomButton
            onPress={secondaryOnPress}
            title={modalValues.secondaryTitle}/>
          </View>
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

export default CustomModal;
