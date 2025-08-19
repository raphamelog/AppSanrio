import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import mymelody from '../screens/mymelody';
import hellokitty from '../screens/hellokitty';
import personagens from '../screens/personagens';

const Tab = createBottomTabNavigator();

export default function AppNavigator(){
    return (
        <NavigationContainer>
            <Tab.Navigator>
                <Tab.Screen name = "mymelody" component={mymelody}/>
                <Tab.Screen name = "hellokitty" component={hellokitty}/>
                <Tab.Screen name = "personagens" component={personagens}>
                </Tab.Screen>
            </Tab.Navigator>
        </NavigationContainer>
    )
}
