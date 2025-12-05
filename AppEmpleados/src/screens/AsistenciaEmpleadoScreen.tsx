import React, { useState, useEffect } from "react";
import { View, StyleSheet, Text, ActivityIndicator, ScrollView, TouchableOpacity, TextInput } from "react-native";
import { DrawerScreenProps } from "@react-navigation/drawer";
import { ReportesDrawerParams } from "../navigator/ReportesNavigator";
import { useAsistenciaEmpleado } from "../hooks/useReportes";

type Props = DrawerScreenProps<ReportesDrawerParams, 'AsistenciaEmpleadoScreen'>;

export const AsistenciaEmpleadoScreen = ({ route }: Props) => {
    const { empleado } = route.params as { empleado: any };
    const { data, isLoading, loadData } = useAsistenciaEmpleado();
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
                    <ActivityIndicator size="large" color="#3B82F6" />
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
                            <Text style={style.btnBuscarText}>Ver Asistencias</Text>
                        </TouchableOpacity>
                    </View>

                    {data && (
                        <View style={style.dataContainer}>
                            <View style={style.mainCard}>
                                <View style={style.cardContent}>
                                    <View style={style.iconCircle}>
                                        <Text style={style.icon}>✓</Text>
                                    </View>
                                    <Text style={style.totalLabel}>Total de Asistencias</Text>
                                    <Text style={style.totalValue}>{data.total_asistencias}</Text>
                                    <View style={style.subtext}>
                                        <Text style={style.subtextValue}>registros en el período</Text>
                                    </View>
                                </View>
                            </View>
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
        backgroundColor: "#8B5CF6",
        borderRadius: 10,
        paddingVertical: 13,
        alignItems: "center",
        shadowColor: '#8B5CF6',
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
    mainCard: {
        backgroundColor: "#1E293B",
        borderRadius: 14,
        paddingVertical: 28,
        paddingHorizontal: 20,
        marginBottom: 12,
        borderWidth: 2,
        borderColor: "#8B5CF6",
        shadowColor: '#8B5CF6',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
        alignItems: "center",
    },
    cardContent: {
        alignItems: "center",
        width: "100%",
    },
    iconCircle: {
        width: 70,
        height: 70,
        borderRadius: 35,
        backgroundColor: "#8B5CF6",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 16,
        shadowColor: '#8B5CF6',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.5,
        shadowRadius: 8,
        elevation: 5,
    },
    icon: {
        fontSize: 38,
        fontWeight: "900",
        color: "white",
    },
    totalLabel: {
        fontSize: 14,
        color: "#94A3B8",
        fontWeight: "600",
        marginBottom: 10,
        textTransform: "uppercase",
        letterSpacing: 1,
    },
    totalValue: {
        fontSize: 42,
        fontWeight: "900",
        color: "#8B5CF6",
        marginBottom: 12,
    },
    subtext: {
        marginTop: 8,
    },
    subtextValue: {
        fontSize: 12,
        color: "#64748B",
        fontWeight: "500",
        fontStyle: "italic",
    },
});
