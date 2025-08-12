import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import mymelody from '../screens/mymelody';
import hellokitty from '../screens/hellokitty';

const Tab = createBottomTabNavigator();

export default function AppNavigator(){
    return (
        <NavigationContainer>
            <Tab.Navigator>
                <Tab.Screen name = "mymelody" component={mymelody}/>
                <Tab.Screen name = "hellokitty" component={hellokitty}>
                </Tab.Screen>
            </Tab.Navigator>
        </NavigationContainer>
    )
}
