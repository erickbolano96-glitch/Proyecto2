import React, { useState } from 'react';
import { StatusBar, Text, View } from 'react-native';
import { TitleComponent } from '../components/TitleComponent';
import { PRIMARY_COLOR } from '../commons/constants';
import { BodyComponent } from '../components/BodyComponent';
import { stylesGlobal } from '../theme/appTheme';
import { InputComponent } from '../components/InputComponent';
import { ButtonComponent } from '../components/ButtonComponent';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigator/StackNavigator';

interface FormLogin {
    email: string;
    password: string;
}

type LoginScreenNavigationProp = NativeStackNavigationProp<RootStackParamList,'Login'>;

export const LoginScreen = () => {

const navigation = useNavigation<LoginScreenNavigationProp>();
const [formLogin, setFormLogin] = useState<FormLogin>({
    email: '',
    password: ''
});

    const handleChangeValue = (name: string, value: string): void => {
    setFormLogin({ ...formLogin, [name]: value });
};

    const handleSignIn = (): void => {

    !formLogin.email || !formLogin.password
        ? console.log('Campos vacíos')
        : console.log('Login correcto', formLogin);
};

return (
    <View style={stylesGlobal.container}>

      <StatusBar backgroundColor={PRIMARY_COLOR} />

      <TitleComponent title='Iniciar Sesión' />

      <BodyComponent>

        <Text style={stylesGlobal.titleWelcome}>
          Bienvenido de nuevo a BurgerHouse 🍔!
        </Text>

        <Text>
          Realiza tus compras de manera rápida y segura
        </Text>

        <View style={stylesGlobal.containerInput}>

          <InputComponent
            placeholder='Correo'
            keyboardType='email-address'
            handleChangeValue={handleChangeValue}
            name='email'
          />

          <InputComponent
            placeholder='Contraseña'
            keyboardType='default'
            handleChangeValue={handleChangeValue}
            name='password'
            isPassword={true}
          />

        </View>

        <ButtonComponent
          buttonText='Iniciar'
          onPress={handleSignIn}
        />

        <ButtonComponent
          buttonText='Crear cuenta'
          onPress={() => navigation.navigate('Register')}
        />

      </BodyComponent>

    </View>
  );
};