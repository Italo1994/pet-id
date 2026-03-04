import { createNativeStackNavigator } from "@react-navigation/native-stack";

const { Screen, Navigator } = createNativeStackNavigator();

import { LoginScreen } from "../screens/Login/LoginScreen";
import { SignUpScreen } from "../screens/SignUp/SignupScreen";
import { RegisterPetScreen } from "../screens/RegisterPet/RegisterPetScreen";
import { GetStartedScreen } from "../screens/GetStarted/GetStartedScreen";
import { PetDashboardScreen } from "../screens/PetDashboard/PetDashboardScreen";

export function StackRoutes() {
     return (
        <Navigator>
            <Screen
                name="login"
                component={LoginScreen}
            />

            <Screen
                name="signup"
                component={SignUpScreen}
            />
            <Screen
                name="registerpet"
                component={RegisterPetScreen}
            />
            <Screen
                name="getstarted"
                component={GetStartedScreen}
            />
            <Screen
                name="petdashboard"
                component={PetDashboardScreen}
            />
        </Navigator>
     )
}