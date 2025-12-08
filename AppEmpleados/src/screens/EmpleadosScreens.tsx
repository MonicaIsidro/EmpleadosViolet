import React from 'react';
import { DrawerScreenProps } from '@react-navigation/drawer';
import { ReportesDrawerParams } from '../navigator/ReportesNavigator';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { EmpleadosDetail } from '../components/EmpleadosDetail';
import { CreateEmpleadoDto } from '../interfaces/empleadosInterface';

type Props = DrawerScreenProps<ReportesDrawerParams, 'EmpleadosScreens'>;

export const EmpleadosScreens = ({ route, navigation }: Props) => {
    const { empleado } = route.params as { empleado: CreateEmpleadoDto };

    if (!empleado) {
        return (
            <View style={styles.containerLoading}>
                <ActivityIndicator color="#7C3AED" size={60} />
            </View>
        );
    }

    return(
        <View style={styles.root}>
            <EmpleadosDetail empleado={empleado} navigation={navigation} />
        </View>
    );
};

const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: '#143C0B',
    },
    containerLoading: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#143C0B',
    },
});
