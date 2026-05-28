import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';

export default function TelaSwitch() {
    return (
        <ScrollView contentContainerStyle={estilos.fundo}>

            <Text style={estilos.titulo}>Componente Switch</Text>

            <View style={estilos.descricaoBox}>
                <Text style={estilos.descricaoTitulo}>O que é o Switch?</Text>
                <Text style={estilos.descricaoTexto}>
                    O <Text style={estilos.destaque}>Switch</Text> é um componente do React Native
                    que funciona como um botão de liga/desliga. Ele é usado quando o usuário
                    precisa ativar ou desativar uma opção.
                </Text>
                <Text style={estilos.descricaoTexto}>
                    Propriedades principais:{'\n'}
                    {'  '}• <Text style={estilos.destaque}>value</Text> — estado atual (true/false){'\n'}
                    {'  '}• <Text style={estilos.destaque}>onValueChange</Text> — função chamada ao mudar{'\n'}
                    {'  '}• <Text style={estilos.destaque}>trackColor</Text> — cor do trilho{'\n'}
                    {'  '}• <Text style={estilos.destaque}>thumbColor</Text> — cor do botão circular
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
        color: '#429ebd',
        marginBottom: 8,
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
