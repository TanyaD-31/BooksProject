import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthorDetailScreen } from './src/screens/AuthorDetailScreen/AuthorDetailScreen';
import { BookDetailScreen } from './src/screens/BookDetailScreen/BookDetailScreen';
import { BookListScreen } from './src/screens/BookListScreen/BookListScreen';
import { HomeScreen } from './src/screens/HomeScreen/HomeScreen';
import type { RootStackParamList } from './src/types';
import { colors } from './src/styles';
import { CacheProvider } from './src/cache';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <CacheProvider>
      <SafeAreaProvider>
        <StatusBar
          barStyle="dark-content"
          backgroundColor={colors.background}
        />
        <NavigationContainer>
          <Stack.Navigator
            initialRouteName="Home"
            screenOptions={{
              headerStyle: { backgroundColor: colors.white },
              headerTintColor: colors.primary,
              headerTitleStyle: { fontWeight: '700' },
              contentStyle: { backgroundColor: colors.background },
              headerShadowVisible: false,
            }}
          >
            <Stack.Screen
              name="Home"
              component={HomeScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="BookList"
              component={BookListScreen}
              options={{ headerBackButtonDisplayMode: 'minimal' }}
            />
            <Stack.Screen
              name="BookDetail"
              component={BookDetailScreen}
              options={{
                title: 'Book details',
                headerBackButtonDisplayMode: 'minimal',
              }}
            />
            <Stack.Screen
              name="AuthorDetail"
              component={AuthorDetailScreen}
              options={{
                title: 'Author details',
                headerBackButtonDisplayMode: 'minimal',
              }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </SafeAreaProvider>
    </CacheProvider>
  );
}
