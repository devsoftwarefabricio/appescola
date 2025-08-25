import React from 'react';
import { StatusBar } from 'react-native';
import AppNavigator from './src/navigation/AppNavigator';
import { NavigationContainer } from '@react-navigation/native';

const App = () => {
  return (
    <NavigationContainer>
      <StatusBar style="light" backgroundColor="#107C41" />
      <AppNavigator />
    </NavigationContainer>
  );
};

export default App;