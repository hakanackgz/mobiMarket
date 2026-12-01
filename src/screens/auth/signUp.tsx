import { Formik } from 'formik';
import React from 'react';
import { SafeAreaView, View, Text, ScrollView } from 'react-native';
import { defaultScreenStyle } from '../../styles/defaultScreenStyle';
import CustomInput from '../../components/ui/customInput';
import CustomButton from '../../components/ui/customButton';
import { Call, Lock, Profile, Sms } from 'iconsax-react-nativejs';
import Colors from '../../theme/colors';
import { SignupSchema } from '../../utils/validationSchemas';
import { AppDispatch, RootState } from '../../store/store';
import { useDispatch, useSelector } from 'react-redux';
import { userSigUp } from '../../store/actions/authActions';
import CustomModal from '../../components/ui/customModal';
import { closeModal } from '../../store/slice/authSlice';
import { AUTHROUTES } from '../../utils/routes';

const SignUp: React.FC = ({ navigation, route }) => {
  const { signUpPending, modal } = useSelector(
    (state: RootState) => state.auth,
  );
  const dispatch: AppDispatch = useDispatch();
  const handleOnPress = () => {
    if (modal.status == 'success') {
      dispatch(closeModal());
      navigation.navigate(AUTHROUTES.SIGNIN);
    } else dispatch(closeModal());
  };
  return (
    <SafeAreaView style={defaultScreenStyle.safeAreaView}>
      <View style={defaultScreenStyle.container}>
        <CustomModal 
        primaryOnPress={handleOnPress}
        secondaryOnPress={()=>dispatch(closeModal())} 
        modalValues={modal} 
        
        />
        <Formik
          initialValues={{
            name: '',
            email: '',
            password: '',
            rePassword: '',
            phone: '',
          }}
          onSubmit={values => dispatch(userSigUp(values))}
          validationSchema={SignupSchema}
        >
          {({ handleChange, handleBlur, handleSubmit, values, errors }) => (
            <ScrollView
              contentContainerStyle={{ paddingBottom: 100 }}
              showsVerticalScrollIndicator={false}
            >
              <View style={{ marginVertical: 20 }}>
                <Text
                  style={{
                    fontSize: 24,
                    fontWeight: '600',
                    marginVertical: 5,
                  }}
                >
                  Create Account
                </Text>
                <Text
                  style={{
                    fontSize: 16,
                    marginVertical: 5,
                    color: Colors.INACTIVECOLOR,
                  }}
                >
                  Start learning with create your account
                </Text>
              </View>
              <CustomInput
                error={errors.name}
                leftIcon={<Profile size={26} color={Colors.INACTIVECOLOR} />}
                placeholder="Create your name"
                label="Name"
                onChangeText={handleChange('name')}
                onBlur={handleBlur('name')}
                value={values.name}
              />
              <CustomInput
                error={errors.email}
                leftIcon={<Sms size={26} color={Colors.INACTIVECOLOR} />}
                placeholder="Enter your email"
                label="Email"
                onChangeText={handleChange('email')}
                onBlur={handleBlur('email')}
                value={values.email}
              />
              <CustomInput
                error={errors.phone}
                leftIcon={<Call size={26} color={Colors.INACTIVECOLOR} />}
                placeholder="Enter your phone number"
                label="Phone Number"
                onChangeText={handleChange('phone')}
                onBlur={handleBlur('phone')}
                value={values.phone}
              />
              <CustomInput
                error={errors.password}
                leftIcon={<Lock size={26} color={Colors.INACTIVECOLOR} />}
                placeholder="Create your password"
                label="Password"
                onChangeText={handleChange('password')}
                onBlur={handleBlur('password')}
                value={values.password}
              />
              <CustomInput
                error={errors.rePassword}
                leftIcon={<Lock size={26} color={Colors.INACTIVECOLOR} />}
                placeholder="Create your password"
                label="Password Again"
                onChangeText={handleChange('rePassword')}
                onBlur={handleBlur('rePassword')}
                value={values.rePassword}
              />
              <View style={{ marginTop: 10 }}>
                <CustomButton
                  pending={signUpPending}
                  onPress={handleSubmit}
                  title="Create Account"
                />
              </View>
            </ScrollView>
          )}
        </Formik>
      </View>
    </SafeAreaView>
  );
};

export default SignUp;
