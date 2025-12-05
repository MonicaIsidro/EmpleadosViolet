import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { EmpleadosScreens } from '../screens/EmpleadosScreens';
import { ReporteAsistenciaScreen } from '../screens/ReporteAsistenciaScreen';
//import { AsistenciaEmpleadoScreen } from '../screens/AsistenciaEmpleadoScreen';
import { NominaScreen } from '../screens/NominaScreen';
//import { DiasTrabaladosScreen } from '../screens/DiasTrabaladosScreen';
import { ReporteProduccionScreen } from '../screens/ReporteProduccionScreen';
//import { HorasTrabajadasScreen } from '../screens/HorasTrabajadasScreen';
import { UnidadesProducidasScreen } from '../screens/UnidadesProducidasScreen';
import { CreateEmpleadoDto } from '../interfaces/empleadosInterface';
import { HomeEmpleados } from '../screens/HomeEmpleados';

export type ReportesDrawerParams = {
    EmpleadosScreens: { empleado: CreateEmpleadoDto };
    ReporteAsistenciaScreen: { empleado: CreateEmpleadoDto };
    //AsistenciaEmpleadoScreen: { empleado: CreateEmpleadoDto };
    NominaScreen: { empleado: CreateEmpleadoDto };
    //DiasTrabaladosScreen: { empleado: CreateEmpleadoDto };
    ReporteProduccionScreen: { empleado: CreateEmpleadoDto };
    //HorasTrabajadasScreen: { empleado: CreateEmpleadoDto };
    UnidadesProducidasScreen: { empleado: CreateEmpleadoDto };
};

const Drawer = createDrawerNavigator<ReportesDrawerParams>();

export const ReportesNavigator = ({ empleado }: { empleado: CreateEmpleadoDto }) => {
    return (
        <Drawer.Navigator
            screenOptions={{
                headerShown: true,
                headerStyle: {
                    backgroundColor: '#ffffffff',
                    borderBottomWidth: 2,
                    borderBottomColor: '#7C3AED',
                },
                headerTintColor: '#FFFFFF',
                headerTitleStyle: {
                    fontWeight: '800',
                    fontSize: 17,
                    letterSpacing: 0.3,
                    color: '#ffff',
                },
                drawerActiveTintColor: '#7C3AED',
                drawerInactiveTintColor: '#94A3B8',
                drawerActiveBackgroundColor: '#ffff',
                drawerLabelStyle: {
                    fontSize: 14,
                    fontWeight: '600',
                    letterSpacing: 0.2,
                },
                drawerStyle: {
                    backgroundColor: '#641262',
                    borderRightWidth: 1,
                    borderRightColor: '#334155',
                },
                drawerItemStyle: {
                    borderRadius: 10,
                    marginHorizontal: 10,
                    marginVertical: 6,
                    paddingVertical: 12,
                    borderLeftWidth: 3,
                    borderLeftColor: 'transparent',
                },
            }}
        >
            <Drawer.Screen
                name="EmpleadosScreens"
                component={EmpleadosScreens}
                initialParams={{ empleado }}
                options={{ 
                    title: 'Detalles',
                    drawerLabel: 'Detalles Empleado',
                }}
            />
            <Drawer.Screen
                name="ReporteAsistenciaScreen"
                component={ReporteAsistenciaScreen}
                initialParams={{ empleado }}
                options={{ 
                    title: 'Reporte Asistencia',
                    drawerLabel: 'Reporte Asistencia',
                }}
            />
            {/* <Drawer.Screen
                name="AsistenciaEmpleadoScreen"
                component={AsistenciaEmpleadoScreen}
                initialParams={{ empleado }}
                options={{ 
                    title: 'Asistencia Detallada',
                    drawerLabel: 'Asistencia Detallada',
                }}
            /> */}
            <Drawer.Screen
                name="NominaScreen"
                component={NominaScreen}
                initialParams={{ empleado }}
                options={{ 
                    title: 'Nómina',
                    drawerLabel: 'Nómina',
                }}
            />
            {/* <Drawer.Screen
                name="DiasTrabaladosScreen"
                component={DiasTrabaladosScreen}
                initialParams={{ empleado }}
                options={{ 
                    title: 'Días Trabajados',
                    drawerLabel: 'Días Trabajados',
                }}
            /> */}
            <Drawer.Screen
                name="ReporteProduccionScreen"
                component={ReporteProduccionScreen}
                initialParams={{ empleado }}
                options={{ 
                    title: 'Reporte Producción',
                    drawerLabel: 'Reporte Producción',
                }}
            />
            {/* <Drawer.Screen
                name="HorasTrabajadasScreen"
                component={HorasTrabajadasScreen}
                initialParams={{ empleado }}
                options={{ 
                    title: 'Horas Trabajadas',
                    drawerLabel: 'Horas Trabajadas',
                }}
            /> */}
            <Drawer.Screen
                name="UnidadesProducidasScreen"
                component={UnidadesProducidasScreen}
                initialParams={{ empleado }}
                options={{ 
                    title: 'Unidades Producidas',
                    drawerLabel: 'Unidades Producidas',
                }}
            />
        </Drawer.Navigator>
    );
};
