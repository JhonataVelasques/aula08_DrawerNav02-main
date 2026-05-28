import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createDrawerNavigator } from "@react-navigation/drawer";
import TelaSwitch from "./src/Telas/TelaSwitch";
import TelaFlatList from "./src/Telas/TelaFlatList";
import TelaSectionList from "./src/Telas/TelaSectionList";
import TelaSliderPicker from "./src/Telas/TelaSliderPicker";

const Drawer = createDrawerNavigator();

function App() {
    return (
        <NavigationContainer>
            <Drawer.Navigator initialRouteName="Switch">
                <Drawer.Screen name="Switch" component={TelaSwitch} />
                <Drawer.Screen name="FlatList" component={TelaFlatList} />
                <Drawer.Screen name="SectionList" component={TelaSectionList} />
                <Drawer.Screen name="Slider e Picker" component={TelaSliderPicker} />
            </Drawer.Navigator>
        </NavigationContainer>
    );
}

export default App;
