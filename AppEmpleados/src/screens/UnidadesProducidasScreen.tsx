import React, { useState, useEffect } from "react";
import { View, StyleSheet, Text, ActivityIndicator, ScrollView, TouchableOpacity, TextInput } from "react-native";
import { DrawerScreenProps } from "@react-navigation/drawer";
import { ReportesDrawerParams } from "../navigator/ReportesNavigator";
import { useUnidadesProducidas } from "../hooks/useReportes";

type Props = DrawerScreenProps<ReportesDrawerParams, 'UnidadesProducidasScreen'>;

export const UnidadesProducidasScreen = ({ route }: Props) => {
    const { empleado } = route.params as { empleado: any };
    const { data, isLoading, loadData } = useUnidadesProducidas();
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
                    {/* <View style={style.filterContainer}>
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
                            <Text style={style.btnBuscarText}>Consultar Producción</Text>
                        </TouchableOpacity>
                    </View> */}

                    {data && (
                        <View style={style.dataContainer}>
                            <View style={style.headerStats}>
                                {/* <View style={style.statCard}>
                                    <Text style={style.statLabel}>Total Items</Text>
                                    <Text style={style.statValue}>{data.total?.length || 0}</Text>
                                </View> */}
                                <Text style={style.unitLabel}> Consulta de unidades de produccion </Text>
                            </View>

                            {data.total && data.total.length > 0 && (
                                <>
                                    {data.total.map((item, index) => (
                                        <View key={index} style={style.mainCard}>
                                            <View style={style.cardContent}>
                                                <Text style={style.totalLabel}>Unidades Producidas</Text>
                                                <Text style={style.totalValue}>{item.total_producido}</Text>
                                                <Text style={style.unitLabel}>unidades</Text>
                                            </View>
                                        </View>
                                    ))}
                                </>
                            )}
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
        backgroundColor: "#F4C2F3",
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
        backgroundColor: "#CCF4C3",
        borderRadius: 8,
        paddingHorizontal: 14,
        paddingVertical: 12,
        borderWidth: 2,
        borderColor: "#475569",
        color: "#0000",
        fontSize: 13,
        fontWeight: "500",
    },
    btnBuscar: {
        backgroundColor: "#143C0B",
        borderRadius: 10,
        paddingVertical: 13,
        alignItems: "center",
        shadowColor: '#143C0B',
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
        marginBottom: 18,
        flexDirection: "row",
        justifyContent: "space-around",
    },
    statCard: {
        backgroundColor: "#CCF4C3",
        borderRadius: 12,
        padding: 18,
        minWidth: "50%",
        alignItems: "center",
        borderWidth: 2,
        borderColor: "#35D8DB",
        shadowColor: '#35D8DB',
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
        fontSize: 26,
        fontWeight: "800",
        color: "#35D8DB",
    },
    mainCard: {
        backgroundColor: "#CCF4C3",
        borderRadius: 14,
        paddingVertical: 24,
        paddingHorizontal: 20,
        marginBottom: 14,
        borderWidth: 2,
        borderColor: "#143C0B",
        shadowColor: '#143C0Bs',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    cardContent: {
        alignItems: "center",
    },
    totalLabel: {
        fontSize: 22,
        color: "#143C0B",
        fontWeight: "600",
        marginBottom: 10,
        textTransform: "uppercase",
        letterSpacing: 1,
    },
    totalValue: {
        fontSize: 56,
        fontWeight: "900",
        color: "#143C0B",
        marginBottom: 8,
    },
    unitLabel: {
        fontSize: 22,
        color: "#64748B",
        fontWeight: "500",
        fontStyle: "italic",
    },
});
