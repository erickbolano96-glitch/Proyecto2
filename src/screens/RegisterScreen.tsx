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

interface FormRegister {
    name: string;
    email: string;
    password: string;
}

type RegisterScreenNavigationProp = NativeStackNavigationProp<RootStackParamList,'Register'>;

export const RegisterScreen = () => {

const navigation = useNavigation<RegisterScreenNavigationProp>();
const [formRegister, setFormRegister] = useState<FormRegister>({
    name: '',
    email: '',
    password: ''
});

const handleChangeValue = (name: string, value: string): void => {
    setFormRegister({ ...formRegister, [name]: value });
};

const handleSignUp = (): void => {

    !formRegister.name || !formRegister.email || !formRegister.password
        ? console.log('Campos incompletos')
        : console.log('Registro correcto', formRegister);
};

return (
    <View style={stylesGlobal.container}>

      <StatusBar backgroundColor={PRIMARY_COLOR} />

      <TitleComponent title='Crear Cuenta' />

      <BodyComponent>

        <Text style={stylesGlobal.titleWelcome}>
          Regístrate y disfruta 🍔
        </Text>

        <View style={stylesGlobal.containerInput}>

          <InputComponent
            placeholder='Nombre'
            keyboardType='default'
            handleChangeValue={handleChangeValue}
            name='name'
          />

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
          buttonText='Registrarse'
          onPress={handleSignUp}
        />

        <ButtonComponent
          buttonText='Volver al Login'
          onPress={() => navigation.navigate('Login')}
        />

      </BodyComponent>

    </View>
  );
};