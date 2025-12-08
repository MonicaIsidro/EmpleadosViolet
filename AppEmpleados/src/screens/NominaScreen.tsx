import React, { useState, useEffect } from "react";
import { View, StyleSheet, Text, ActivityIndicator, ScrollView, TouchableOpacity, TextInput } from "react-native";
import { DrawerScreenProps } from "@react-navigation/drawer";
import { ReportesDrawerParams } from "../navigator/ReportesNavigator";
import { useNomina } from "../hooks/useReportes";

type Props = DrawerScreenProps<ReportesDrawerParams, 'NominaScreen'>;

export const NominaScreen = ({ route }: Props) => {
    const { empleado } = route.params as { empleado: any };
    const { data, isLoading, loadData } = useNomina();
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
                            <Text style={style.btnBuscarText}>Consultar Nómina</Text>
                        </TouchableOpacity>
                    </View>

                    {data && (
                        <View style={style.dataContainer}>
                            <View style={style.mainCard}>
                                <View style={style.mainCardHeader}>
                                    <Text style={style.mainCardTitle}>Resumen de Asistencia para Nómina</Text>
                                </View>
                                <View style={style.statsRow}>
                                    <View style={[style.statBox, { borderLeftColor: "#3CB021" }]}>
                                        <Text style={style.statBoxLabel}>Días Trabajados</Text>
                                        <Text style={[style.statBoxValue, { color: "#3CB021" }]}>{data.diasTrabajados}</Text>
                                    </View>
                                    <View style={[style.statBox, { borderLeftColor: "#3CB021" }]}>
                                        <Text style={style.statBoxLabel}>Registros</Text>
                                        <Text style={[style.statBoxValue, { color: "#3CB021" }]}>{data.asistencias?.length || 0}</Text>
                                    </View>
                                </View>
                                <View style={style.divider} />
                                <View style={style.totalSection}>
                                    <Text style={style.totalLabel}>Total a Pagar</Text>
                                    <Text style={style.totalAmount}>${data.total}</Text>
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
        backgroundColor: "#CCF4C3",
    },
    containerLoading: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#CCF4C3",
    },
    content: {
        flex: 1,
        paddingHorizontal: 14,
        paddingTop: 12,
    },
    filterContainer: {
        marginBottom: 20,
        backgroundColor: "#CCF4C3",
        borderRadius: 12,
        padding: 16,
        borderWidth: 1,
        borderColor: "#CCF4C3",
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
        backgroundColor: "#EDFBEA",
        borderRadius: 8,
        paddingHorizontal: 14,
        paddingVertical: 12,
        borderWidth: 2,
        borderColor: "#EDFBEA",
        color: "#0000",
        fontSize: 13,
        fontWeight: "500",
    },
    btnBuscar: {
        backgroundColor: "#3CB021",
        borderRadius: 10,
        paddingVertical: 13,
        alignItems: "center",
        shadowColor: '#DA70D6',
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
        backgroundColor: "#CCF4C3",
        borderRadius: 14,
        padding: 18,
        marginBottom: 12,
        borderWidth: 2,
        borderColor: "#071504",
        shadowColor: '#071504',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    mainCardHeader: {
        marginBottom: 16,
    },
    mainCardTitle: {
        fontSize: 18,
        fontWeight: "800",
        color: "#071504",
    },
    statsRow: {
        flexDirection: "column",
        gap: 12,
        marginBottom: 16,
    },
    statBox: {
        flex: 1,
        backgroundColor: "#CCF4C3",
        borderRadius: 10,
        borderLeftWidth: 4,
        padding: 14,
    },
    statBoxLabel: {
        fontSize: 11,
        color: "#071504",
        fontWeight: "600",
        marginBottom: 8,
        textTransform: "uppercase",
    },
    statBoxValue: {
        fontSize: 22,
        fontWeight: "800",
    },
    divider: {
        height: 1,
        backgroundColor: "#071504",
        marginVertical: 14,
    },
    totalSection: {
        alignItems: "center",
    },
    totalLabel: {
        fontSize: 12,
        color: "#0000",
        fontWeight: "600",
        marginBottom: 8,
        textTransform: "uppercase",
    },
    totalAmount: {
        fontSize: 32,
        fontWeight: "900",
        color: "#071504",
    },
});
