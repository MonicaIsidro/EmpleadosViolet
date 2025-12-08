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
                <ActivityIndicator size="large" color="#7C3AED" />
            </View>
        );
    }

    // const renderHeader = () => (
    //     <View style={style.filterContainer}>
    //         <View style={style.dateInputRow}>
    //             <TextInput
    //                 style={[style.input, style.inputHalf]}
    //                 placeholder="DD/MM/YYYY"
    //                 placeholderTextColor="#64748B"
    //                 value={fechaInicio}
    //                 onChangeText={setFechaInicio}
    //             />
    //             <TextInput
    //                 style={[style.input, style.inputHalf]}
    //                 placeholder="DD/MM/YYYY"
    //                 placeholderTextColor="#64748B"
    //                 value={fechaFin}
    //                 onChangeText={setFechaFin}
    //             />
    //         </View>
    //         <TouchableOpacity style={style.btnBuscar} onPress={handleLoadData}>
    //             <Text style={style.btnBuscarText}>Cargar Producción</Text>
    //         </TouchableOpacity>
    //     </View>
    // );

    return (
        <View style={style.root}>
            <FlatList
                style={style.content}
                data={data || []}
                keyExtractor={(item, index) => index.toString()}
                //ListHeaderComponent={renderHeader}
                renderItem={({ item }) => (
                    <View style={style.card}>
                        <View style={style.cardTop}>
                            <View>
                                <Text style={style.empleadoName}>{item.e_nombre}</Text>
                                <Text style={style.empleadoLastName}>{item.e_apellido_p}</Text>
                            </View>
                            <View style={[style.unidadBadge, 
                                { backgroundColor: 
                                typeof item.p_unidadesProducidas === 'string' ? parseInt(item.p_unidadesProducidas) > 100 ? '#27AE60' : '#F59E0B' : item.p_unidadesProducidas > 100 ? '#27AE60' : '#F59E0B'
                                 }]}>
                                <Text style={style.unidadBadgeValue}>{item.p_unidadesProducidas}</Text>
                                <Text style={style.unidadBadgeLabel}>unidades</Text>
                            </View>
                        </View>
                        <View style={style.cardDivider} />
                        <View style={style.cardBottom}>
                            <View style={style.infoBox}>
                                <Text style={style.infoLabel}>Fecha</Text>
                                <Text style={style.infoValue}>{item.p_fecha}</Text>
                            </View>
                            <View style={style.infoBox}>
                                <Text style={style.infoLabel}>Turno</Text>
                                <Text style={style.infoValue}>{item.p_turno}</Text>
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
        borderColor: "#FCCF4C",
        color: "#0000",
        fontSize: 13,
        fontWeight: "500",
    },
    btnBuscar: {
        backgroundColor: "#EC4899",
        borderRadius: 10,
        paddingVertical: 13,
        alignItems: "center",
        shadowColor: '#EC4899',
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
        backgroundColor: "#CCF4C3",
        borderRadius: 12,
        padding: 14,
        marginBottom: 14,
        borderWidth: 1,
        borderColor: "#CCF4C3",
        shadowColor: '#CCF4C3',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 4,
        elevation: 3,
    },
    cardTop: {
        flexDirection: "column",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 12,
    },
    empleadoName: {
        fontSize: 14,
        fontWeight: "700",
        color: "#0000",
    },
    empleadoLastName: {
        fontSize: 12,
        fontWeight: "500",
        color: "#94A3B8",
        marginTop: 2,
    },
    unidadBadge: {
        borderRadius: 10,
        paddingHorizontal: 12,
        paddingVertical: 8,
        alignItems: "center",
    },
    unidadBadgeValue: {
        fontSize: 16,
        fontWeight: "800",
        color: "white",
    },
    unidadBadgeLabel: {
        fontSize: 10,
        fontWeight: "600",
        color: "#CCF4C3",
        marginTop: 2,
    },
    cardDivider: {
        height: 1,
        backgroundColor: "#334155",
        marginVertical: 12,
    },
    cardBottom: {
        flexDirection: "column",
        gap: 12,
    },
    infoBox: {
        flex: 1,
        backgroundColor: "#EDFBEA",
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
        color: "#000000",
    },
});
