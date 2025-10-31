import React from 'react';
import { ScrollView, View, FlatList, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useQuery } from '@apollo/client/react';

import Header from '../components/home/Header';
import HeroCarousel from '../components/home/HeroCarousel';
import Text from '../components/ui/Text';
import ProductCard from '../components/ProductCard';
import NovidadesSection from '../components/home/NovidadesSection';
import DestaquesSection from '../components/home/DestaquesSection';
import SelecaoComDescontoSection from '../components/home/SelecaoComDescontoSection';
import { Theme } from '../theme';
import { SEARCH_PRODUCTS } from '../graphql/queries';

const slides = [
  {
    id: '1',
    image: {
      uri: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80',
    },
    title: 'DOLCE RIVIERA',
    subtitle: 'nova coleção inspirada na Festa\ndos Limões de Cinque Terre',
  },
  {
    id: '2',
    image: {
      uri: 'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1200&q=80',
    },
    title: 'NOVIDADES',
    subtitle: 'descubra nossa curadoria',
  },
  {
    id: '3',
    image: {
      uri: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=1200&q=80',
    },
    title: 'COLEÇÕES',
    subtitle: 'cama • mesa • banho',
  },
] as const;

export default function HomeScreen() {
  const navigation: any = useNavigation();
  const { data } = useQuery(SEARCH_PRODUCTS, {
    variables: { input: { term: '', take: 6, skip: 0 } },
  });

  const products = data?.search?.items ?? [];
  const destaqueBanner =
    'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1200&q=80';

  return (
    <ScrollView style={{ backgroundColor: Theme.colors.bg }}>
      <View style={{ position: 'relative' }}>
        <HeroCarousel slides={slides} />
        <Header
          variant="dark"
          onMenu={() => {}}
          onAccount={() => navigation.navigate('Account')}
          onCart={() => navigation.navigate('Cart')}
          onSearchSubmit={() => {}}
          style={{ position: 'absolute', top: 0, left: 0, right: 0 }}
        />
      </View>

      <View
        style={{
          backgroundColor: Theme.colors.primary,
          paddingVertical: 10,
          alignItems: 'center',
          marginBottom: 24,
        }}
      >
        <Text
          color="bg"
          size="sm"
          weight="medium"
          style={{ textAlign: 'center' }}
        >
          + novo por aqui? aproveite o cupom{' '}
          <Text weight="bold">PRIMEIRACOMPRA</Text> e garanta 10% de desconto +
        </Text>
      </View>

      <NovidadesSection slug="novidades" take={10} title="NOVIDADES" />

      <DestaquesSection />

      <SelecaoComDescontoSection />
    </ScrollView>
  );
}
