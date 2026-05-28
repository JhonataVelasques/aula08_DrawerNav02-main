import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';

export default function TelaSectionList() {
    return (
        <ScrollView contentContainerStyle={estilos.fundo}>

            <Text style={estilos.titulo}>Componente SectionList</Text>

            <View style={estilos.descricaoBox}>
                <Text style={estilos.descricaoTitulo}>O que é o SectionList?</Text>
                <Text style={estilos.descricaoTexto}>
                    O <Text style={estilos.destaque}>SectionList</Text> é semelhante ao FlatList,
                    porém permite agrupar itens em seções com cabeçalhos. Ideal para listas
                    organizadas por categorias ou datas.
                </Text>
                <Text style={estilos.descricaoTexto}>
                    Propriedades principais:{'\n'}
                    {'  '}• <Text style={estilos.destaque}>sections</Text> — array de seções (cada uma com title e data){'\n'}
                    {'  '}• <Text style={estilos.destaque}>renderItem</Text> — como cada item é exibido{'\n'}
                    {'  '}• <Text style={estilos.destaque}>renderSectionHeader</Text> — cabeçalho de cada seção{'\n'}
                    {'  '}• <Text style={estilos.destaque}>keyExtractor</Text> — chave única de cada item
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
