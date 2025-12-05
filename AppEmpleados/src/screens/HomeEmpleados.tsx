import React, { useState, useMemo } from "react";
import { View, StyleSheet, FlatList, Text, ActivityIndicator, TextInput, TouchableOpacity, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { useEmpleados } from "../hooks/useEmpleados";
import { RootStackParams } from "../navigator/EmpleadosNavigator";

type HomeEmpleadosNavigationProp = StackNavigationProp<RootStackParams, 'HomeEmpleados'>;

export const HomeEmpleados = () => {
    const navigation = useNavigation<HomeEmpleadosNavigationProp>();
    const { empleados, isLoading, LoadEmpleados } = useEmpleados();
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedArea, setSelectedArea] = useState<string | null>(null);

    // Obtener áreas únicas para filtro
    const areas = useMemo(() => {
        const areasSet = new Set(empleados.map(e => e.area).filter(Boolean));
        return Array.from(areasSet);
    }, [empleados]);

    // Filtrar empleados por búsqueda y área
    const filteredEmpleados = useMemo(() => {
        return empleados.filter(empleado => {
            const matchesSearch = 
                empleado.nombre.toLowerCase().includes(searchQuery.toLowerCase()) ||
                empleado.apellido_p.toLowerCase().includes(searchQuery.toLowerCase()) ||
                (empleado.id_empleado?.toString() || "").includes(searchQuery);
            
            const matchesArea = !selectedArea || empleado.area === selectedArea;
            
            return matchesSearch && matchesArea;
        });
    }, [empleados, searchQuery, selectedArea]);

    const EmpleadoRow = ({ empleado }: any) => {
        return (
            <TouchableOpacity 
                style={style.empleadoRow}
                activeOpacity={0.7}
                onPress={() => navigation.navigate("Reportes", { empleado })}
            >
                <View style={style.rowContent}>
                    <View style={style.avatarContainer}>
                        <Text style={style.avatarText}>
                            {empleado.nombre[0]}{empleado.apellido_p[0]}
                        </Text>
                    </View>
                    
                    <View style={style.empleadoInfo}>
                        <Text style={style.empleadoNombre}>
                            {empleado.nombre} {empleado.apellido_p}
                        </Text>
                        <Text style={style.empleadoArea}>{empleado.area}</Text>
                        <Text style={style.empleadoId}>ID: {empleado.id_empleado}</Text>
                    </View>
                </View>
                
                <View style={style.rowAction}>
                    <Text style={style.arrowIcon}>›</Text>
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <View style={style.root}>
            {/* Header Premium */}
            <View style={style.headerGradient}>
                <View style={style.headerContent}>
                    <Text style={style.headerTitle}>Gestor de Empleados</Text>
                    {/*<Text style={style.headerSubtitle}>Gestión de los emp</Text>*/}
                </View>
            </View>

            {/* Search & Filter Section */}
            <View style={style.filterSection}>
                <View style={style.searchContainer}>
                    <Text style={style.searchIcon}>🔍</Text>
                    <TextInput
                        style={style.searchInput}
                        placeholder="Buscar por nombre o ID..."
                        placeholderTextColor="#9CA3AF"
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                    {searchQuery !== "" && (
                        <TouchableOpacity onPress={() => setSearchQuery("")}>
                            <Text style={style.clearIcon}>✕</Text>
                        </TouchableOpacity>
                    )}
                </View>

                {/* Area Filter */}
                {/* <View style={style.filterChips}>
                    <TouchableOpacity 
                        style={[style.chip, !selectedArea && style.chipActive]}
                        onPress={() => setSelectedArea(null)}
                    >
                        <Text style={[style.chipText, !selectedArea && style.chipTextActive]}>
                            Todos
                        </Text>
                    </TouchableOpacity>
                    {areas.map(area => (
                        <TouchableOpacity 
                            key={area}
                            style={[style.chip, selectedArea === area && style.chipActive]}
                            onPress={() => setSelectedArea(area)}
                        >
                            <Text style={[style.chipText, selectedArea === area && style.chipTextActive]}>
                                {area}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View> */}
            </View>

            {/* Stats Bar */}
            <View style={style.statsBar}>
                <View style={style.statItem}>
                    <Text style={style.statNumber}>{filteredEmpleados.length}</Text>
                    <Text style={style.statLabel}>Empleados</Text>
                </View>
                <View style={style.statDivider} />
                <View style={style.statItem}>
                    <Text style={style.statNumber}>{areas.length}</Text>
                    <Text style={style.statLabel}>Áreas</Text>
                </View>
                {/* <View style={style.statDivider} />
                <View style={style.statItem}>
                    <Text style={style.statNumber}>{empleados.length}</Text>
                    <Text style={style.statLabel}>Total</Text>
                </View> */}
            </View>

            {/* List */}
            <FlatList
                data={filteredEmpleados}
                keyExtractor={(empleado, index) => `${empleado.id_empleado}${index}`}
                renderItem={({ item }) => <EmpleadoRow empleado={item} />}
                onEndReached={LoadEmpleados}
                onEndReachedThreshold={0.2}
                scrollIndicatorInsets={{ right: 2 }}
                ListEmptyComponent={
                    <View style={style.emptyState}>
                        <Text style={style.emptyStateIcon}>👥</Text>
                        <Text style={style.emptyStateTitle}>No hay empleados</Text>
                        <Text style={style.emptyStateText}>
                            {searchQuery ? "Intenta con otro término de búsqueda" : "Carga empleados para comenzar"}
                        </Text>
                    </View>
                }
                ListFooterComponent={
                    isLoading ? (
                        <ActivityIndicator
                            style={style.loader}
                            size={50}
                            color="#3B82F6"
                        />
                    ) : null
                }
            />
        </View>
    );
}

const style = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: '#F4B8FF',
    },
    headerGradient: {
        backgroundColor: '#F4B8FF',
        paddingTop: 28,
        paddingBottom: 24,
        paddingHorizontal: 20,
        borderBottomWidth: 2,
        borderBottomColor: '#16001A',
    },
    headerContent: {
        justifyContent: 'flex-start',
    },
    headerTitle: {
        fontSize: 34,
        fontWeight: '800',
        color: '#FFFFFF',
        marginBottom: 4,
        letterSpacing: -0.5,
    },
    headerSubtitle: {
        fontSize: 14,
        color: '#A0AEC0',
        fontWeight: '500',
        letterSpacing: 0.2,
    },
    filterSection: {
        paddingHorizontal: 16,
        paddingTop: 16,
        paddingBottom: 12,
        backgroundColor: '#F4B8FF',
        borderBottomWidth: 1,
        borderBottomColor: '#0000FF',
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FBE6FF',
        borderRadius: 12,
        paddingHorizontal: 12,
        marginBottom: 12,
        borderWidth: 2,
        borderColor: '#7C3AED',
    },
    searchIcon: {
        fontSize: 16,
        marginRight: 8,
    },
    searchInput: {
        flex: 1,
        paddingVertical: 12,
        fontSize: 15,
        color: '#E2E8F0',
        fontWeight: '500',
    },
    clearIcon: {
        fontSize: 16,
        color: '#7C3AED',
        marginLeft: 8,
    },
    filterChips: {
        flexDirection: 'row',
        justifyContent: 'flex-start',
        gap: 8,
        marginBottom: 4,
    },
    chip: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        backgroundColor: '#ED8AFF',
        borderWidth: 1,
        borderColor: '#3D0047',
    },
    chipActive: {
        backgroundColor: '#7C3AED',
        borderColor: '#7C3AED',
    },
    chipText: {
        fontSize: 13,
        fontWeight: '600',
        color: '#3D0047',
    },
    chipTextActive: {
        color: '#FFFFFF',
    },
    statsBar: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        paddingVertical: 14,
        paddingHorizontal: 16,
        backgroundColor: '#00FFFF',
        borderBottomWidth: 1,
        borderBottomColor: '#334155',
    },
    statItem: {
        alignItems: 'center',
        flex: 1,
    },
    statNumber: {
        fontSize: 20,
        fontWeight: '800',
        color: '#7C3AED',
        marginBottom: 2,
    },
    statLabel: {
        fontSize: 12,
        fontWeight: '600',
        color: '#006affff',
        letterSpacing: 0.2,
    },
    statDivider: {
        width: 1,
        height: 40,
        backgroundColor: '#3e8fffff',
        marginHorizontal: 8,
    },
    empleadoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        marginHorizontal: 8,
        marginVertical: 6,
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        borderLeftWidth: 4,
        borderLeftColor: '#5E1B6C',
        shadowColor: '#5E1B6C',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
        elevation: 5,
    },
    rowContent: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
    },
    avatarContainer: {
        width: 44,
        height: 44,
        borderRadius: 10,
        backgroundColor: '#5E1B6C',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
        borderWidth: 2,
        borderColor: '#5E1B6C',
    },
    avatarText: {
        fontSize: 14,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    empleadoInfo: {
        flex: 1,
    },
    empleadoNombre: {
        fontSize: 15,
        fontWeight: '700',
        color: '#000000ff',
        marginBottom: 4,
    },
    empleadoArea: {
        fontSize: 12,
        fontWeight: '600',
        color: '#4000ffff',
        marginBottom: 2,
        textTransform: 'uppercase',
        letterSpacing: 0.3,
    },
    empleadoId: {
        fontSize: 11,
        fontWeight: '500',
        color: '#64748B',
    },
    rowAction: {
        marginLeft: 12,
    },
    arrowIcon: {
        fontSize: 24,
        color: '#7C3AED',
    },
    emptyState: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 60,
    },
    emptyStateIcon: {
        fontSize: 56,
        marginBottom: 16,
    },
    emptyStateTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#E2E8F0',
        marginBottom: 8,
    },
    emptyStateText: {
        fontSize: 14,
        color: '#056dffff',//OENDIENTE
        textAlign: 'center',
        paddingHorizontal: 32,
    },
    loader: {
        height: 100,
        justifyContent: 'center',
    },
});
