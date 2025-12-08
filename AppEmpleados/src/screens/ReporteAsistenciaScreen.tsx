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
                <ActivityIndicator size={60} color="#216313" />
            </View>
        );
    }

    // `const renderHeader = () => (
    //     <>
    //         <View style={style.headerStats}>
    //             {data && (
    //                 <>
    //                     <View style={style.statCard}>
    //                         <Text style={style.statLabel}>Total Registros</Text>
    //                         <Text style={style.statValue}>{data.total}</Text>
    //                     </View>
    //                 </>
    //             )}
    //         </View>

    //         <View style={style.filterContainer}>
    //             <View style={style.dateInputRow}>
    //                 <TextInput
    //                     style={[style.input, style.inputHalf]}
    //                     placeholder="DD/MM/YYYY"
    //                     placeholderTextColor="#64748B"
    //                     value={fechaInicio}
    //                     onChangeText={setFechaInicio}
    //                 />
    //                 <TextInput
    //                     style={[style.input, style.inputHalf]}
    //                     placeholder="DD/MM/YYYY"
    //                     placeholderTextColor="#64748B"
    //                     value={fechaFin}
    //                     onChangeText={setFechaFin}
    //                 />
    //             </View>
    //             <TouchableOpacity style={style.btnBuscar} onPress={handleLoadData}>
    //                 <Text style={style.btnBuscarText}>Buscar Registros</Text>
    //             </TouchableOpacity>
    //         </View>
    //     </>
    // );`

    return (
        <View style={style.root}>
            <FlatList
                style={style.content}
                data={data?.data || []}
                keyExtractor={(item) => item.a_id_reg_a.toString()}
                //ListHeaderComponent={renderHeader}
                renderItem={({ item }) => (
                    <View style={style.card}>
                        <View style={style.cardHeader}>
                            <Text style={style.empleadoName}> 
                                {item.e_nombre} {item.e_apellido_p}
                                <Text>               </Text>
                                    <View style={[
                                        style.turnoBadge, 
                                        { backgroundColor: 
                                            item.a_turno === 'Matutino' ? '#3B82F6' : item.a_turno === 'Vespertino' ? '#F59E0B' : '#49D629' 
                                            }]}>
                                        <Text style={style.turnoBadgeText}>{item.a_turno}</Text>
                                
                                    </View>
                            </Text>
                            
                        </View>
                        <View style={style.cardDivider} />
                        <View style={style.timeContainer}>
                            <View style={style.timeBlock}>
                                <Text style={style.timeLabel}>Entrada</Text>
                                <Text style={style.timeValue}> {item.a_horaEntrada}</Text>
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
    headerStats: {
        marginBottom: 18,
        flexDirection: "column",
        justifyContent: "space-around",
    },
    statCard: {
        backgroundColor: "#CCF4C3",
        borderRadius: 12,
        padding: 18,
        minWidth: "45%",
        alignItems: "center",
        borderWidth: 2,
        borderColor: "#3B82F6",
        shadowColor: '#3B82F6',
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
        color: "#3B82F6",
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
        flexDirection: "column",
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
        backgroundColor: "#3B82F6",
        borderRadius: 10,
        paddingVertical: 13,
        alignItems: "center",
        shadowColor: '#3B82F6',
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
        padding: 12,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: "#143C0B",
        shadowColor: '#143C0B',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 4,
        elevation: 3,
    },
    cardHeader: {
        flexDirection: "column",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 12,
    },
    empleadoName: {
        fontSize: 15,
        fontWeight: "700",
        color: "#0000",
        flex: 1,
    },
    turnoBadge: {
        paddingHorizontal: 15,
        paddingVertical: 5,
        borderRadius: 20,
    },
    turnoBadgeText: {
        color: "white",
        fontSize: 11,
        fontWeight: "700",

    },
    cardDivider: {
        height: 1,
        backgroundColor: "#216313",
        marginBottom: 12,
    },
    timeContainer: {
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-around",
    },
    timeBlock: {
        alignItems: "center",
        flex: 1,
    },
    timeLabel: {
        fontSize: 11,
        color: "#0000",
        fontWeight: "600",
        marginBottom: 6,
        textTransform: "uppercase",
    },
    timeValue: {
        fontSize: 16,
        fontWeight: "800",
        color: "#216313",
    },
    timeSeparator: {
        width: 190,
        height: 3,
        backgroundColor: "#000000",
        marginHorizontal: 12,
    },
});
