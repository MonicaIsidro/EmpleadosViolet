import { createStackNavigator } from "@react-navigation/stack";
import { HomeEmpleados } from "../screens/HomeEmpleados";
import { ReportesNavigator } from "./ReportesNavigator";
import { CreateEmpleadoDto } from '../interfaces/empleadosInterface';

export type RootStackParams = {
    HomeEmpleados: undefined;
    Reportes: { empleado: CreateEmpleadoDto };
}

export const EmpleadosNavigator = () => {
    const Stack = createStackNavigator<RootStackParams>();
    
    return (
        <Stack.Navigator
            initialRouteName="HomeEmpleados"
            screenOptions={{
                headerMode: "float",
                headerShown: false,
            }}
        >
            <Stack.Screen name="HomeEmpleados" component={ HomeEmpleados } />
            <Stack.Screen 
                name="Reportes" 
                component={({ route }: any) => <ReportesNavigator empleado={route.params.empleado} />}
                options={{ headerShown: false }}
            />
        </Stack.Navigator>
    );
}
