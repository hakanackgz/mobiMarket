import React,{useEffect} from 'react';
import { Formik } from 'formik';
import { SafeAreaView, View, Text, ScrollView } from 'react-native';
import { defaultScreenStyle } from '../../styles/defaultScreenStyle';
import CustomInput from '../../components/ui/customInput';
import CustomButton from '../../components/ui/customButton';
import { Lock, Sms } from 'iconsax-react-nativejs';
import Colors from '../../theme/colors';
import { SigInSchema } from '../../utils/validationSchemas';
import { AppDispatch, RootState } from '../../store/store';
import { useDispatch, useSelector } from 'react-redux';
import { userSignIn } from '../../store/actions/authActions';
import { AUTHROUTES } from '../../utils/routes';
import CustomModal from '../../components/ui/customModal';
import { closeModal } from '../../store/slice/authSlice';

const SignIn: React.FC = ({ navigation, route }) => {
    const {signInPending,isLogin,modal} =useSelector((state:RootState)=>state.auth)
    const dispatch:AppDispatch=useDispatch()

    useEffect(() => {
      if(isLogin)
        navigation.goBack()
    }, [isLogin])
    
  return (
    <SafeAreaView style={defaultScreenStyle.safeAreaView}>
      <View style={defaultScreenStyle.container}>
        <CustomModal
        secondaryOnPress={()=>dispatch(closeModal())}
        primaryOnPress={()=>dispatch(closeModal())}
        modalValues={modal}/>
        <Formik
          initialValues={{
            email: 'serhatustek@gmail.com',
            password: '1234qwer',
          }}
          onSubmit={values => dispatch(userSignIn(values))}
          validationSchema={SigInSchema}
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
                  Login Account
                </Text>
                <Text
                  style={{
                    fontSize: 16,
                    marginVertical: 5,
                    color: Colors.INACTIVECOLOR,
                  }}
                >
                  Please login with registered account
                </Text>
              </View>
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
                error={errors.password}
                leftIcon={<Lock size={26} color={Colors.INACTIVECOLOR} />}
                placeholder="Create your password"
                label="Password"
                onChangeText={handleChange('password')}
                onBlur={handleBlur('password')}
                value={values.password}
              />
              <View style={{ marginTop: 10 }}>
                <CustomButton pending={signInPending} onPress={handleSubmit} title="Sign In" />
                <Text style={{color:Colors.INACTIVECOLOR,textAlign:"center",marginVertical:30,fontSize:16}}>-0r-</Text>
                <CustomButton  onPress={()=>navigation.navigate(AUTHROUTES.SIGNUP)} title="Sign Up" />
              </View>
            </ScrollView>
          )}
        </Formik>
      </View>
    </SafeAreaView>
  );
};

export default SignIn;
