import React from "react";
import { View, Text, StyleSheet, Dimensions, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParams } from "../navigator/EmpleadosNavigator";
import { CreateEmpleadoDto } from "../interfaces/empleadosInterface";

interface Props {
    empleado: CreateEmpleadoDto;
}

export const EmpleadosCard = ({empleado}: Props) => {
    const widthDimension = Dimensions.get('window').width;
    
    type EmpleadosCardNavigationProp = StackNavigationProp<RootStackParams, 'Reportes'>;
    const navigation = useNavigation<EmpleadosCardNavigationProp>();

    return (
        <View>  
            <TouchableOpacity
                onPress={ () => navigation.navigate("Reportes", { empleado }) }
                activeOpacity={ 0.7 }
            >
                <View
                    style={{
                        ...style.cardContainer,
                        width: widthDimension * 0.2,
                    }}
                >
                    <View style={ style.colorBar } />
                    <View style={ style.contentWrapper }>
                        <Text
                            style={ style.nombre }
                        >
                            { empleado.nombre }
                        </Text>
                        <Text
                            style={ style.apellido }
                        >
                            { empleado.apellido_p }
                        </Text>
                        <Text
                            style={ style.puesto }
                        >
                            { empleado.area }
                        </Text>
                    </View>
                </View>
            </TouchableOpacity>
        </View>
    );
}

const style = StyleSheet.create({
    cardContainer: {
        marginHorizontal: 8,
        width: 120,
        height: 160,
        marginBottom: 18,
        borderRadius: 12,
        overflow: "hidden",
        backgroundColor: '#FFFFFF',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3,
        
    },
    colorBar: {
        height: 4,
        backgroundColor: '#3B82F6',
        width: '100%'
    },
    contentWrapper: {
        flex: 1,
        paddingHorizontal: 12,
        paddingVertical: 14,
        justifyContent: 'flex-start'
    },
    nombre: {
        color: "#1F2937",
        fontSize: 15,
        fontWeight: "700",
        marginBottom: 6,
        lineHeight: 18
    },
    apellido: {
        color: "#6B7280",
        fontSize: 13,
        fontWeight: "600",
        marginBottom: 8,
        lineHeight: 16
    },
    puesto: {
        color: "#3B82F6",
        fontSize: 11,
        fontWeight: "700",
        textTransform: "uppercase",
        letterSpacing: 0.3
    }
});
