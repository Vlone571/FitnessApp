import { NavigationContainer } from '@react-navigation/native';
import TabNavigator from './App/navigation';
import { FoodProvider } from './src/FoodContext';
import OnboardingModal from './App/OnboardingModal';

export default function App() {
  return (
    <FoodProvider>
      <NavigationContainer>
        <TabNavigator />
      </NavigationContainer>
      <OnboardingModal />
    </FoodProvider>
  )
}