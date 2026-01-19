import { NavigationContainer } from '@react-navigation/native';
import TabNavigator from './App/navigation';
import { FoodProvider } from './src/FoodContext';

export default function App() {
  return (
    <FoodProvider>
      <NavigationContainer>
        <TabNavigator />
      </NavigationContainer>
    </FoodProvider>
  )
}