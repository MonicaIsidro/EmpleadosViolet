import React from "react";
import { View, StyleSheet, FlatList, Text, ActivityIndicator } from "react-native";
import { useEmpleados } from "../hooks/useEmpleados";
import { EmpleadosCard } from "../components/EmpleadosCard";

export const HomeEmpleados = () => {
    const { empleados, isLoading, LoadEmpleados } = useEmpleados();

    return (
        <View style={ style.root }>
            <FlatList
                data={ empleados }
                keyExtractor={ (empleado, index) => `${empleado._id}${index}` }
                // Header
                ListHeaderComponent={(
                    <View style={ style.headerContainer }>
                        <Text style={ style.titulo }>Empleados</Text>
                    </View>
                )}
                showsVerticalScrollIndicator={false}
                numColumns={2}
                renderItem={ ({item}) => (
                    <EmpleadosCard empleado={item} />
                )}
                onEndReached={ LoadEmpleados }
                onEndReachedThreshold={ 0.2 }
                // Footer
                ListFooterComponent={(
                    <ActivityIndicator
                        style={{ height: 120 }}
                        size={ 60 }
                        color="pink"
                    />
                )}
            />
        </View>
    );
}

const style = StyleSheet.create({
    root:{
        flex:1,
        justifyContent: "center",
        alignItems: "center"
    },
    headerContainer: {
        paddingVertical: 20,
        paddingHorizontal: 10,
        backgroundColor: '#4A90E2',
        borderBottomLeftRadius: 15,
        borderBottomRightRadius: 15,
        marginBottom: 10
    },
    titulo: {
        fontSize: 60,
        fontWeight: 'bold',
        color: 'white',
        textAlign: 'center'
    }
});
