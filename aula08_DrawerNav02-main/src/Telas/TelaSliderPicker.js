import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';

export default function TelaSliderPicker() {
    return (
        <ScrollView contentContainerStyle={estilos.fundo}>

            <Text style={estilos.titulo}>Componentes Slider e Picker</Text>

            <View style={estilos.descricaoBox}>
                <Text style={estilos.descricaoTitulo}>O que é o Slider?</Text>
                <Text style={estilos.descricaoTexto}>
                    O <Text style={estilos.destaque}>Slider</Text> é um componente que permite ao
                    usuário selecionar um valor numérico deslizando um botão em uma barra.
                    Usado para volumes, notas, intensidades, etc.{'\n'}
                    {'  '}• <Text style={estilos.destaque}>minimumValue / maximumValue</Text> — limites{'\n'}
                    {'  '}• <Text style={estilos.destaque}>step</Text> — incremento de cada passo{'\n'}
                    {'  '}• <Text style={estilos.destaque}>onValueChange</Text> — função chamada ao mover
                </Text>

                <Text style={estilos.descricaoTitulo}>O que é o Picker?</Text>
                <Text style={estilos.descricaoTexto}>
                    O <Text style={estilos.destaque}>Picker</Text> é um componente de seleção (lista
                    suspensa / dropdown). Permite escolher uma opção de uma lista.{'\n'}
                    {'  '}• <Text style={estilos.destaque}>selectedValue</Text> — valor selecionado{'\n'}
                    {'  '}• <Text style={estilos.destaque}>onValueChange</Text> — função ao selecionar{'\n'}
                    {'  '}• <Text style={estilos.destaque}>Picker.Item</Text> — cada opção da lista
                </Text>
            </View>

        </ScrollView>
    );
}

const estilos = StyleSheet.create({
    fundo: {
        flexGrow: 1,
        backgroundColor: '#f0f4f8',
        padding: 16,
    },
    titulo: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#1a1a2e',
        textAlign: 'center',
        marginBottom: 16,
    },
    descricaoBox: {
        backgroundColor: '#1a1a2e',
        borderRadius: 10,
        padding: 16,
        marginBottom: 20,
    },
    descricaoTitulo: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#27ae60',
        marginBottom: 8,
        marginTop: 6,
    },
    descricaoTexto: {
        fontSize: 14,
        color: '#e0e0e0',
        lineHeight: 22,
        marginBottom: 8,
    },
    destaque: {
        color: '#f0c040',
        fontWeight: 'bold',
    },
});
