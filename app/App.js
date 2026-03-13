import 'react-native-gesture-handler';

import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './src/screens/homeScreen';

const Stack = createNativeStackNavigator();

export default function App() {
    return (
        <SafeAreaProvider>

          <StatusBar barStyle="light-content" backgroundColor="#1a1a2e"/>
          <NavigationContainer>
            <Stack.Navigator initialRouteName='Home' screenOptions={{headerStyle: {backgroundColor: '#1a1a2e'}, headerTintColor: '#eee', headerShadowVisible: false,}}>
              <Stack.Screen name="Home" component={HomeScreen} options={{headerShown: false}}/>
            </Stack.Navigator>
          </NavigationContainer>
        </SafeAreaProvider>
    );
}
