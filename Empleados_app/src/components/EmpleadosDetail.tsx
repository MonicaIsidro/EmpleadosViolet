import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { CreateEmpleadoDto } from '../interfaces/empleadosInterface';

interface Props {
    empleado: CreateEmpleadoDto;
    navigation?: any;
}

export const EmpleadosDetail = ({ empleado, navigation }: Props) => {
    const goHome = () => {
        if (navigation) {
            navigation.navigate('HomeEmpleados');
        }
    };
    return (
        <ScrollView style={styles.contenedor}>
            {/* Información Personal */}
            <View style={styles.seccion}>
                <Text style={styles.tituloSeccion}>Información Personal</Text>
                <View style={styles.fila}>
                    <Text style={styles.etiqueta}>Nombre:</Text>
                    <Text style={styles.valor}>{empleado.nombre}</Text>
                </View>
                <View style={styles.fila}>
                    <Text style={styles.etiqueta}>Apellido Paterno:</Text>
                    <Text style={styles.valor}>{empleado.apellido_p || empleado.apellido || 'N/A'}</Text>
                </View>
                <View style={styles.fila}>
                    <Text style={styles.etiqueta}>Apellido Materno:</Text>
                    <Text style={styles.valor}>{empleado.apellido_m || 'N/A'}</Text>
                </View>
                <View style={styles.fila}>
                    <Text style={styles.etiqueta}>Área:</Text>
                    <Text style={styles.valor}>{empleado.area}</Text>
                </View>
                <View style={styles.fila}>
                    <Text style={styles.etiqueta}>Turno:</Text>
                    <Text style={styles.valor}>{empleado.turno}</Text>
                </View>
                <View style={styles.fila}>
                    <Text style={styles.etiqueta}>Salario Diario:</Text>
                    <Text style={styles.valor}>${empleado.salarioDiario}</Text>
                </View>
                <View style={styles.fila}>
                    <Text style={styles.etiqueta}>Activo:</Text>
                    <Text style={[styles.valor, { color: empleado.activo ? '#27AE60' : '#E74C3C' }]}>
                        {empleado.activo ? 'Sí' : 'No'}
                    </Text>
                </View>
            </View>

            {/* Nota */}
            <View style={styles.seccion}>
                <TouchableOpacity style={styles.btnHome} onPress={goHome}>
                    <Text style={styles.btnHomeText}>← Regresar al Home</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    contenedor: {
        flex: 1,
        backgroundColor: '#f7f7f7',
        padding: 15,
    },
    seccion: {
        marginBottom: 20,
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    tituloSeccion: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 12,
        color: '#357ABD',
        borderBottomWidth: 2,
        borderBottomColor: '#4A90E2',
        paddingBottom: 8,
    },
    fila: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 10,
        paddingBottom: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    etiqueta: {
        fontSize: 14,
        fontWeight: '600',
        color: '#555',
        flex: 1,
    },
    valor: {
        fontSize: 14,
        color: '#333',
        fontWeight: '500',
        flex: 1,
        textAlign: 'right',
    },
    btnReporte: {
        backgroundColor: '#4A90E2',
        borderRadius: 8,
        paddingVertical: 12,
        paddingHorizontal: 15,
        marginBottom: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    btnReporteText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 14,
    },
    nota: {
        fontSize: 14,
        color: '#666',
        fontStyle: 'italic',
        textAlign: 'center',
        paddingVertical: 10,
    },
    btnHome: {
        backgroundColor: '#4A90E2',
        borderRadius: 8,
        paddingVertical: 12,
        paddingHorizontal: 15,
        justifyContent: 'center',
        alignItems: 'center',
    },
    btnHomeText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 14,
    },
});
