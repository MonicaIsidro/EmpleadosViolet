import React, { useState, useEffect } from "react";
import { View, StyleSheet, Text, ActivityIndicator, TouchableOpacity, TextInput, FlatList } from "react-native";
import { DrawerScreenProps } from "@react-navigation/drawer";
import { ReportesDrawerParams } from "../navigator/ReportesNavigator";
import { useDiasTrabajados } from "../hooks/useReportes";

type Props = DrawerScreenProps<ReportesDrawerParams, 'DiasTrabaladosScreen'>;

export const DiasTrabaladosScreen = ({ route }: Props) => {
    const { empleado } = route.params as { empleado: any };
    const { data, isLoading, loadData } = useDiasTrabajados();
    const [fechaInicio, setFechaInicio] = useState("01/01/2025");
    const [fechaFin, setFechaFin] = useState("02/01/2025");

    const handleLoadData = () => {
        loadData(empleado.id_empleado, fechaInicio, fechaFin);
    };

    useEffect(() => {
        handleLoadData();
    }, []);

    if (isLoading) {
        return (
            <View style={style.containerLoading}>
                <ActivityIndicator size="large" color="#7C3AED" />
            </View>
        );
    }

    const renderHeader = () => (
        <>
            <View style={style.headerStats}>
                {data && data.length > 0 && (
                    <View style={style.statCard}>
                        <Text style={style.statLabel}>Total Días</Text>
                        <Text style={style.statValue}>{data.length}</Text>
                    </View>
                )}
            </View>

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
                    <Text style={style.btnBuscarText}>Buscar Días</Text>
                </TouchableOpacity>
            </View>
        </>
    );

    return (
        <View style={style.root}>
            <FlatList
                style={style.content}
                data={data || []}
                keyExtractor={(item, index) => index.toString()}
                ListHeaderComponent={renderHeader}
                renderItem={({ item }) => (
                    <View style={style.card}>
                        <View style={style.cardHeader}>
                            <Text style={style.fechaLabel}>Fecha</Text>
                            <Text style={style.fechaValue}>{item.a_fecha}</Text>
                        </View>
                        <View style={style.cardDivider} />
                        <View style={style.timeContainer}>
                            <View style={style.timeBlock}>
                                <Text style={style.timeLabel}>Entrada</Text>
                                <Text style={style.timeValue}>{item.a_horaEntrada}</Text>
                            </View>
                            <View style={style.timeSeparator} />
                            <View style={style.timeBlock}>
                                <Text style={style.timeLabel}>Salida</Text>
                                <Text style={style.timeValue}>{item.a_horaSalida}</Text>
                            </View>
                        </View>
                    </View>
                )}
            />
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
    headerStats: {
        marginBottom: 18,
        flexDirection: "row",
        justifyContent: "space-around",
    },
    statCard: {
        backgroundColor: "#1E293B",
        borderRadius: 12,
        padding: 18,
        minWidth: "45%",
        alignItems: "center",
        borderWidth: 2,
        borderColor: "#06B6D4",
        shadowColor: '#06B6D4',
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
        color: "#06B6D4",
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
        backgroundColor: "#06B6D4",
        borderRadius: 10,
        paddingVertical: 13,
        alignItems: "center",
        shadowColor: '#06B6D4',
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
    card: {
        backgroundColor: "#1E293B",
        borderRadius: 12,
        padding: 16,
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
    fechaLabel: {
        fontSize: 11,
        color: "#94A3B8",
        fontWeight: "600",
        textTransform: "uppercase",
    },
    fechaValue: {
        fontSize: 15,
        fontWeight: "700",
        color: "#06B6D4",
    },
    cardDivider: {
        height: 1,
        backgroundColor: "#334155",
        marginBottom: 12,
    },
    timeContainer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-around",
    },
    timeBlock: {
        alignItems: "center",
        flex: 1,
    },
    timeLabel: {
        fontSize: 11,
        color: "#94A3B8",
        fontWeight: "600",
        marginBottom: 6,
        textTransform: "uppercase",
    },
    timeValue: {
        fontSize: 16,
        fontWeight: "800",
        color: "#06B6D4",
    },
    timeSeparator: {
        width: 2,
        height: 40,
        backgroundColor: "#334155",
        marginHorizontal: 12,
    },
});
