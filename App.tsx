import * as React from 'react';
import {Button, Text, View} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {GestureHandlerRootView} from 'react-native-gesture-handler';


type InnerStackParamList = {
  InnerHome: undefined;
  InnerDetails: {id: number};
};

type TabParamList = {
  Nested: undefined;
  Other: undefined;
};

const InnerStack = createNativeStackNavigator<InnerStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

function InnerHomeScreen({navigation}: {navigation: any}) {
  return (
    <View style={{flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12}}>
      <Text>Inner Home</Text>
      <Button
        title="Go to Inner Details"
        onPress={() => navigation.navigate('InnerDetails', {id: 1})}
      />
    </View>
  );
}

function InnerDetailsScreen({route}: {route: any}) {
  return (
    <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
      <Text>Inner Details id={route.params.id}</Text>
    </View>
  );
}

function NestedStackNavigator() {
  return (
    <InnerStack.Navigator>
      <InnerStack.Screen name="InnerHome" component={InnerHomeScreen} />
      <InnerStack.Screen name="InnerDetails" component={InnerDetailsScreen} />
    </InnerStack.Navigator>
  );
}

function OtherScreen({navigation}: {navigation: any}) {
  return (
    <View style={{flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12}}>
      <Text>Other Tab</Text>
      <Button
        title="Navigate to nested stack screen"
        onPress={() =>
          navigation.navigate('Nested', {
            screen: 'InnerDetails',
            params: {id: 42},
          })
        }
      />
    </View>
  );
}

export default function App() {
  return (
    <GestureHandlerRootView style={{flex: 1}}>
      <SafeAreaProvider>
        <NavigationContainer>
          <Tab.Navigator>
            <Tab.Screen name="Nested" component={NestedStackNavigator} />
            <Tab.Screen name="Other" component={OtherScreen} />
          </Tab.Navigator>
        </NavigationContainer>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
