import React, { useState, useEffect } from "react";
import { View, StyleSheet, Text, ActivityIndicator, ScrollView, TouchableOpacity, TextInput } from "react-native";
import { DrawerScreenProps } from "@react-navigation/drawer";
import { ReportesDrawerParams } from "../navigator/ReportesNavigator";
import { useHorasTrabajadas } from "../hooks/useReportes";

type Props = DrawerScreenProps<ReportesDrawerParams, 'HorasTrabajadasScreen'>;

export const HorasTrabajadasScreen = ({ route }: Props) => {
    const { empleado } = route.params as { empleado: any };
    const { data, isLoading, loadData } = useHorasTrabajadas();
    const [fechaInicio, setFechaInicio] = useState("01/01/2025");
    const [fechaFin, setFechaFin] = useState("02/01/2025");

    const handleLoadData = () => {
        loadData(empleado.id_empleado, fechaInicio, fechaFin);
    };

    useEffect(() => {
        handleLoadData();
    }, []);

    return (
        <View style={style.root}>
            {isLoading ? (
                <View style={style.containerLoading}>
                    <ActivityIndicator size="large" color="#7C3AED" />
                </View>
            ) : (
                <ScrollView style={style.content}>
                    <View style={style.filterContainer}>
                        <View style={style.dateInputRow}>
                            <TextInput
                                style={[style.input, style.inputHalf]}
                                placeholder="DD/MM/YYYY"
                                placeholderTextColor="#64748B"
                                value={fechaInicio}
                                onChangeText={setFechaInicio}
                            />
                            <TextInput
                                style={[style.input, style.inputHalf]}
                                placeholder="DD/MM/YYYY"
                                placeholderTextColor="#64748B"
                                value={fechaFin}
                                onChangeText={setFechaFin}
                            />
                        </View>
                        <TouchableOpacity style={style.btnBuscar} onPress={handleLoadData}>
                            <Text style={style.btnBuscarText}>Consultar Horas</Text>
                        </TouchableOpacity>
                    </View>

                    {data && Array.isArray(data) && data.length > 0 && (
                        <View style={style.dataContainer}>
                            <View style={style.headerStats}>
                                <View style={style.statCard}>
                                    <Text style={style.statLabel}>Total de Registros</Text>
                                    <Text style={style.statValue}>{data.length}</Text>
                                </View>
                            </View>
                            {data.map((item, index) => (
                                <View key={index} style={style.card}>
                                    <View style={style.cardHeader}>
                                        <View>
                                            <Text style={style.empleadoName}>{item.e_nombre}</Text>
                                            <Text style={style.empleadoLastName}>{item.e_apellido_p}</Text>
                                        </View>
                                        <View style={style.horasBadge}>
                                            <Text style={style.horasValue}>{item.a_horasTrabajadas}</Text>
                                            <Text style={style.horasLabel}>hrs</Text>
                                        </View>
                                    </View>
                                    <View style={style.cardDivider} />
                                    <View style={style.infoRow}>
                                        <View style={style.infoBox}>
                                            <Text style={style.infoLabel}>Fecha</Text>
                                            <Text style={style.infoValue}>{item.a_fecha}</Text>
                                        </View>
                                        <View style={style.infoBox}>
                                            <Text style={style.infoLabel}>Turno</Text>
                                            <Text style={style.infoValue}>{item.a_turno}</Text>
                                        </View>
                                    </View>
                                </View>
                            ))}
                        </View>
                    )}
                </ScrollView>
            )}
        </View>
    );
};

const style = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: "#0F172A",
    },
    containerLoading: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#0F172A",
    },
    content: {
        flex: 1,
        paddingHorizontal: 14,
        paddingTop: 12,
    },
    filterContainer: {
        marginBottom: 20,
        backgroundColor: "#1E293B",
        borderRadius: 12,
        padding: 16,
        borderWidth: 1,
        borderColor: "#334155",
    },
    dateInputRow: {
        flexDirection: "row",
        gap: 10,
        marginBottom: 12,
    },
    inputHalf: {
        flex: 1,
    },
    input: {
        backgroundColor: "#0F172A",
        borderRadius: 8,
        paddingHorizontal: 14,
        paddingVertical: 12,
        borderWidth: 2,
        borderColor: "#475569",
        color: "#E2E8F0",
        fontSize: 13,
        fontWeight: "500",
    },
    btnBuscar: {
        backgroundColor: "#F59E0B",
        borderRadius: 10,
        paddingVertical: 13,
        alignItems: "center",
        shadowColor: '#F59E0B',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 8,
        elevation: 5,
    },
    btnBuscarText: {
        color: "white",
        fontWeight: "700",
        fontSize: 14,
        letterSpacing: 0.5,
    },
    dataContainer: {
        marginBottom: 16,
    },
    headerStats: {
        marginBottom: 16,
        flexDirection: "row",
        justifyContent: "space-around",
    },
    statCard: {
        backgroundColor: "#1E293B",
        borderRadius: 12,
        padding: 16,
        minWidth: "50%",
        alignItems: "center",
        borderWidth: 2,
        borderColor: "#F59E0B",
        shadowColor: '#F59E0B',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    statLabel: {
        fontSize: 11,
        color: "#94A3B8",
        fontWeight: "600",
        marginBottom: 6,
        textTransform: "uppercase",
    },
    statValue: {
        fontSize: 24,
        fontWeight: "800",
        color: "#F59E0B",
    },
    card: {
        backgroundColor: "#1E293B",
        borderRadius: 12,
        padding: 14,
        marginBottom: 14,
        borderWidth: 1,
        borderColor: "#334155",
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 4,
        elevation: 3,
    },
    cardHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 12,
    },
    empleadoName: {
        fontSize: 14,
        fontWeight: "700",
        color: "#F1F5F9",
    },
    empleadoLastName: {
        fontSize: 12,
        fontWeight: "500",
        color: "#94A3B8",
        marginTop: 2,
    },
    horasBadge: {
        backgroundColor: "#F59E0B",
        borderRadius: 10,
        paddingHorizontal: 14,
        paddingVertical: 8,
        alignItems: "center",
    },
    horasValue: {
        fontSize: 16,
        fontWeight: "800",
        color: "white",
    },
    horasLabel: {
        fontSize: 10,
        fontWeight: "600",
        color: "rgba(255,255,255,0.8)",
        marginTop: 2,
    },
    cardDivider: {
        height: 1,
        backgroundColor: "#334155",
        marginVertical: 12,
    },
    infoRow: {
        flexDirection: "row",
        gap: 12,
    },
    infoBox: {
        flex: 1,
        backgroundColor: "#0F172A",
        borderRadius: 8,
        padding: 10,
        alignItems: "center",
    },
    infoLabel: {
        fontSize: 10,
        color: "#94A3B8",
        fontWeight: "600",
        textTransform: "uppercase",
        marginBottom: 4,
    },
    infoValue: {
        fontSize: 13,
        fontWeight: "700",
        color: "#F59E0B",
    },
});
