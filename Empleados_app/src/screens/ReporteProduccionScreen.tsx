import React, { useState, useEffect } from "react";
import { View, StyleSheet, Text, ActivityIndicator, TouchableOpacity, TextInput, FlatList } from "react-native";
import { DrawerScreenProps } from "@react-navigation/drawer";
import { ReportesDrawerParams } from "../navigator/ReportesNavigator";
import { useReporteProduccion } from "../hooks/useReportes";

type Props = DrawerScreenProps<ReportesDrawerParams, 'ReporteProduccionScreen'>;

export const ReporteProduccionScreen = ({ route }: Props) => {
    const { empleado } = route.params as { empleado: any };
    const { data, isLoading, loadData } = useReporteProduccion();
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
                <ActivityIndicator size="large" color="#4A90E2" />
            </View>
        );
    }

    const renderHeader = () => (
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
                        <View style={style.row}>
                            <Text style={style.label}>Empleado:</Text>
                            <Text style={style.value}>{item.e_nombre} {item.e_apellido_p}</Text>
                        </View>
                        <View style={style.row}>
                            <Text style={style.label}>Fecha:</Text>
                            <Text style={style.value}>{item.p_fecha}</Text>
                        </View>
                        <View style={style.row}>
                            <Text style={style.label}>Unidades:</Text>
                            <Text style={[style.value, { color: "#27AE60" }]}>{item.p_unidadesProducidas}</Text>
                        </View>
                        <View style={style.row}>
                            <Text style={style.label}>Turno:</Text>
                            <Text style={style.value}>{item.p_turno}</Text>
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
