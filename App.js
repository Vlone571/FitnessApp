import { NavigationContainer } from '@react-navigation/native';
import TabNavigator from './App/navigation';

export default function App() {
  return (
    <NavigationContainer>
      <TabNavigator />
    </NavigationContainer>
  )
}