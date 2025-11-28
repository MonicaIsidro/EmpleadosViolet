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
                activeOpacity={ 0.8 }
            >
                <View
                    style={{
                        ...style.cardContainer,
                        width: widthDimension * 0.4,
                    }}
                >
                    <View
                        style={{
                            ...style.backgroundTop,
                            backgroundColor: "#4A90E2"
                        }}
                    />
                    <View
                        style={{
                            ...style.backgroundButtom,
                            backgroundColor: "#357ABD"
                        }}
                    />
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
            </TouchableOpacity>
        </View>
    );
}

const style = StyleSheet.create({
    cardContainer: {
        marginHorizontal: 10,
        width: 120,
        height: 140,
        marginBottom: 25,
        borderRadius: 20,
        overflow: "hidden",
        justifyContent: "center",
        alignItems: "center"
    },
    backgroundTop: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: "50%",
        backgroundColor: "#4A90E2",
        transform: [
            { rotateX: "20deg" },
            { rotateY: "-40deg" },
            { scale: 2 }
        ]
    },
    backgroundButtom: {
        position: "absolute",
        top: "50%",
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "#357ABD",
        transform: [
            { rotateX: "20deg" },
            { rotateY: "-40deg" },
            { scale: 2 }
        ]
    },
    nombre: {
        color: "white",
        fontSize: 16,
        fontWeight: "bold",
        marginBottom: 5,
        zIndex: 1
    },
    apellido: {
        color: "white",
        fontSize: 14,
        marginBottom: 5,
        zIndex: 1
    },
    puesto: {
        color: "#FFE082",
        fontSize: 12,
        fontWeight: "600",
        zIndex: 1
    }
});
