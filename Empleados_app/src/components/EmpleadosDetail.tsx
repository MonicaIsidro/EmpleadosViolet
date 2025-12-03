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

    const getStatusColor = (activo: boolean) => {
        return activo ? '#10B981' : '#EF4444';
    };

    const getStatusText = (activo: boolean) => {
        return activo ? 'Activo' : 'Inactivo';
    };

    return (
        <ScrollView style={styles.contenedor}>
            {/* Header Card Premium */}
            <View style={styles.headerCard}>
                <View style={styles.avatarLarge}>
                    <Text style={styles.avatarTextLarge}>
                        {empleado.nombre[0]}{empleado.apellido_p[0]}
                    </Text>
                </View>
                <View style={styles.headerInfo}>
                    <Text style={styles.nombreCompleto}>
                        {empleado.nombre} {empleado.apellido_p}
                    </Text>
                    <View style={styles.areaTurnoRow}>
                        <View style={[styles.badge, styles.areaBadge]}>
                            <Text style={styles.badgeText}>{empleado.area}</Text>
                        </View>
                        <View style={[styles.badge, styles.turnoBadge]}>
                            <Text style={styles.badgeText}>{empleado.turno}</Text>
                        </View>
                    </View>
                    <View style={[styles.statusBadge, { backgroundColor: getStatusColor(empleado.activo) + '20', borderColor: getStatusColor(empleado.activo) }]}>
                        <View style={[styles.statusDot, { backgroundColor: getStatusColor(empleado.activo) }]} />
                        <Text style={[styles.statusText, { color: getStatusColor(empleado.activo) }]}>
                            {getStatusText(empleado.activo)}
                        </Text>
                    </View>
                </View>
            </View>

            {/* Información Personal */}
            <View style={styles.seccion}>
                <View style={styles.seccionHeader}>
                    <Text style={styles.iconSeccion}>👤</Text>
                    <Text style={styles.tituloSeccion}>Información Personal</Text>
                </View>
                
                <View style={styles.detallesFila}>
                    <View style={styles.detalle}>
                        <Text style={styles.labelDetalle}>ID Empleado</Text>
                        <Text style={styles.valorDetalle}>{empleado.id_empleado}</Text>
                    </View>
                    <View style={styles.detalle}>
                        <Text style={styles.labelDetalle}>Nombre</Text>
                        <Text style={styles.valorDetalle}>{empleado.nombre}</Text>
                    </View>
                </View>

                <View style={styles.detallesFila}>
                    <View style={styles.detalle}>
                        <Text style={styles.labelDetalle}>Apellido Paterno</Text>
                        <Text style={styles.valorDetalle}>{empleado.apellido_p || 'N/A'}</Text>
                    </View>
                    <View style={styles.detalle}>
                        <Text style={styles.labelDetalle}>Apellido Materno</Text>
                        <Text style={styles.valorDetalle}>{empleado.apellido_m || 'N/A'}</Text>
                    </View>
                </View>
            </View>

            {/* Información Laboral */}
            <View style={styles.seccion}>
                <View style={styles.seccionHeader}>
                    <Text style={styles.iconSeccion}>💼</Text>
                    <Text style={styles.tituloSeccion}>Información Laboral</Text>
                </View>

                <View style={styles.detallesFila}>
                    <View style={styles.detalle}>
                        <Text style={styles.labelDetalle}>Área</Text>
                        <Text style={styles.valorDetalle}>{empleado.area}</Text>
                    </View>
                    <View style={styles.detalle}>
                        <Text style={styles.labelDetalle}>Turno</Text>
                        <Text style={styles.valorDetalle}>{empleado.turno}</Text>
                    </View>
                </View>

                <View style={styles.detallesFilaCompleta}>
                    <Text style={styles.labelDetalle}>Salario Diario</Text>
                    <Text style={[styles.valorDetalle, styles.salarioDestacado]}>
                        ${empleado.salarioDiario}
                    </Text>
                </View>
            </View>

            {/* Acciones */}
            <View style={styles.seccionAcciones}>
                <TouchableOpacity style={styles.btnAccion} onPress={goHome}>
                    <Text style={styles.btnAccionIcon}>← </Text>
                    <Text style={styles.btnAccionText}>Regresar al Home</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    contenedor: {
        flex: 1,
        backgroundColor: '#0F172A',
        paddingVertical: 0,
    },
    headerCard: {
        backgroundColor: '#1E293B',
        paddingVertical: 28,
        paddingHorizontal: 20,
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: 2,
        borderBottomColor: '#7C3AED',
    },
    avatarLarge: {
        width: 80,
        height: 80,
        borderRadius: 16,
        backgroundColor: '#7C3AED',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
        borderWidth: 3,
        borderColor: '#A78BFA',
        shadowColor: '#7C3AED',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 5,
    },
    avatarTextLarge: {
        fontSize: 28,
        fontWeight: '800',
        color: '#FFFFFF',
    },
    headerInfo: {
        flex: 1,
    },
    nombreCompleto: {
        fontSize: 20,
        fontWeight: '800',
        color: '#FFFFFF',
        marginBottom: 10,
    },
    areaTurnoRow: {
        flexDirection: 'row',
        gap: 8,
        marginBottom: 10,
    },
    badge: {
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 20,
    },
    areaBadge: {
        backgroundColor: '#7C3AED',
    },
    turnoBadge: {
        backgroundColor: '#A78BFA',
    },
    badgeText: {
        fontSize: 11,
        fontWeight: '700',
        color: '#FFFFFF',
        letterSpacing: 0.5,
        textTransform: 'uppercase',
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8,
        borderWidth: 2,
    },
    statusDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginRight: 8,
    },
    statusText: {
        fontSize: 12,
        fontWeight: '700',
        letterSpacing: 0.3,
    },
    seccion: {
        marginTop: 20,
        marginHorizontal: 16,
        marginBottom: 16,
        backgroundColor: '#1E293B',
        borderRadius: 14,
        paddingHorizontal: 16,
        paddingVertical: 18,
        borderLeftWidth: 4,
        borderLeftColor: '#7C3AED',
        shadowColor: '#7C3AED',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
    },
    seccionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 18,
        paddingBottom: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#334155',
    },
    iconSeccion: {
        fontSize: 20,
        marginRight: 10,
    },
    tituloSeccion: {
        fontSize: 16,
        fontWeight: '800',
        color: '#E2E8F0',
        letterSpacing: 0.3,
    },
    detallesFila: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 12,
    },
    detalle: {
        flex: 1,
        backgroundColor: '#0F172A',
        borderRadius: 10,
        paddingHorizontal: 12,
        paddingVertical: 12,
        borderWidth: 1,
        borderColor: '#334155',
    },
    detallesFilaCompleta: {
        backgroundColor: '#0F172A',
        borderRadius: 10,
        paddingHorizontal: 12,
        paddingVertical: 12,
        borderWidth: 1,
        borderColor: '#334155',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    labelDetalle: {
        fontSize: 11,
        fontWeight: '600',
        color: '#94A3B8',
        marginBottom: 6,
        letterSpacing: 0.2,
        textTransform: 'uppercase',
    },
    valorDetalle: {
        fontSize: 14,
        fontWeight: '700',
        color: '#7C3AED',
    },
    salarioDestacado: {
        fontSize: 16,
    },
    seccionAcciones: {
        marginHorizontal: 16,
        marginVertical: 24,
        gap: 12,
    },
    btnAccion: {
        backgroundColor: '#7C3AED',
        borderRadius: 12,
        paddingVertical: 16,
        paddingHorizontal: 16,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#7C3AED',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 4,
    },
    btnAccionIcon: {
        fontSize: 16,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    btnAccionText: {
        color: '#FFFFFF',
        fontWeight: '700',
        fontSize: 15,
        letterSpacing: 0.3,
    },
});
