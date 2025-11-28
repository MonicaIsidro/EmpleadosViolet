import React, { useState, useEffect } from "react";
import { View, StyleSheet, Text, ActivityIndicator, TouchableOpacity, TextInput, FlatList } from "react-native";
import { DrawerScreenProps } from "@react-navigation/drawer";
import { ReportesDrawerParams } from "../navigator/ReportesNavigator";
import { useReporteAsistencia } from "../hooks/useReportes";

type Props = DrawerScreenProps<ReportesDrawerParams, 'ReporteAsistenciaScreen'>;

export const ReporteAsistenciaScreen = ({ route, navigation }: Props) => {
    const { empleado } = route.params as { empleado: any };
    const { data, isLoading, loadData } = useReporteAsistencia();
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
                <ActivityIndicator size={60} color="black" />
            </View>
        );
    }

    if (isLoading) {
        return (
            <View style={style.containerLoading}>
                <ActivityIndicator size="large" color="#4A90E2" />
            </View>
        );
    }

    const renderHeader = () => (
        <>
            <View style={style.filterContainer}>
                <TextInput
                    style={style.input}
                    placeholder="Fecha Inicio"
                    value={fechaInicio}
                    onChangeText={setFechaInicio}
                />
                <TextInput
                    style={style.input}
                    placeholder="Fecha Fin"
                    value={fechaFin}
                    onChangeText={setFechaFin}
                />
                <TouchableOpacity style={style.btnBuscar} onPress={handleLoadData}>
                    <Text style={style.btnBuscarText}>Buscar</Text>
                </TouchableOpacity>
            </View>

            {data && (
                <View style={style.dataContainer}>
                    <View style={style.card}>
                        <Text style={style.label}>Total Registros:</Text>
                        <Text style={style.value}>{data.total}</Text>
                    </View>
                </View>
            )}
        </>
    );

    return (
        <View style={style.root}>
            <View style={style.headerContainer}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Text style={style.backBtn}>←</Text>
                </TouchableOpacity>
                <Text style={style.titulo}>Reporte Asistencia</Text>
            </View>

            <FlatList
                style={style.content}
                data={data?.data || []}
                keyExtractor={(item) => item.a_id_reg_a.toString()}
                ListHeaderComponent={renderHeader}
                renderItem={({ item }) => (
                    <View style={style.card}>
                        <View style={style.row}>
                            <Text style={style.label}>Empleado:</Text>
                            <Text style={style.value}>{item.e_nombre} {item.e_apellido_p}</Text>
                        </View>
                        <View style={style.row}>
                            <Text style={style.label}>Fecha:</Text>
                            <Text style={style.value}>{item.a_fecha}</Text>
                        </View>
                        <View style={style.row}>
                            <Text style={style.label}>Hora Entrada:</Text>
                            <Text style={[style.value, { color: "#4A90E2" }]}>{item.a_horaEntrada}</Text>
                        </View>
                        <View style={style.row}>
                            <Text style={style.label}>Hora Salida:</Text>
                            <Text style={[style.value, { color: "#E74C3C" }]}>{item.a_horaSalida}</Text>
                        </View>
                        <View style={style.row}>
                            <Text style={style.label}>Turno:</Text>
                            <Text style={[style.value, { color: "#F39C12" }]}>{item.a_turno}</Text>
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
        backgroundColor: "#F5F5F5",
    },
    containerLoading: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    headerContainer: {
        backgroundColor: "#4A90E2",
        paddingVertical: 20,
        paddingHorizontal: 15,
        flexDirection: "row",
        alignItems: "center",
    },
    backBtn: {
        fontSize: 30,
        color: "white",
        marginRight: 10,
    },
    titulo: {
        color: "white",
        fontSize: 18,
        fontWeight: "bold",
        flex: 1,
    },
    content: {
        flex: 1,
        padding: 15,
    },
    filterContainer: {
        marginBottom: 20,
    },
    input: {
        backgroundColor: "white",
        borderRadius: 8,
        paddingHorizontal: 15,
        paddingVertical: 10,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: "#DDD",
    },
    btnBuscar: {
        backgroundColor: "#4A90E2",
        borderRadius: 8,
        paddingVertical: 12,
        alignItems: "center",
    },
    btnBuscarText: {
        color: "white",
        fontWeight: "bold",
        fontSize: 16,
    },
    dataContainer: {
        gap: 10,
    },
    card: {
        backgroundColor: "white",
        borderRadius: 8,
        padding: 15,
        marginBottom: 10,
    },
    label: {
        fontSize: 14,
        color: "#666",
        marginBottom: 5,
    },
    value: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#333",
    },
    row: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: "#eee",
    },
});
