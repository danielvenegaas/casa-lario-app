import React from 'react';
import { View, Image, Pressable, Dimensions } from 'react-native';
import Text from '../ui/Text';
import { Theme } from '../../theme';
import { useNavigation } from '@react-navigation/native';

type Highlight = {
  id: string;
  title: string;
  image: { uri: string } | number;
  target: { screen: string; params?: Record<string, any> };
};

type Props = {
  title?: string;
  items?: Highlight[];
};

const FALLBACK_ITEMS: Highlight[] = [
  {
    id: 'limoncino',
    title: 'Enxoval Limoncino',
    image: {
      uri: 'https://images.unsplash.com/photo-1523419414210-1af3ced158b2?auto=format&fit=crop&w=1200&q=80',
    },
    target: { screen: 'Catalog', params: { slug: 'enxoval-limoncino' } },
  },
  {
    id: 'edredom',
    title: 'Edredom Infantil',
    image: {
      uri: 'https://images.unsplash.com/photo-1601972599720-b7fd8c79836d?auto=format&fit=crop&w=1200&q=80',
    },
    target: { screen: 'Catalog', params: { slug: 'edredom-infantil' } },
  },
];

export default function DestaquesSection({
  title = 'DESTAQUES',
  items = FALLBACK_ITEMS,
}: Props) {
  const navigation: any = useNavigation();
  const { width } = Dimensions.get('window');
  const cardPadding = 16;
  const cardWidth = width - cardPadding * 2;
  const imageHeight = cardWidth * 0.55;

  return (
    <View
      style={{
        backgroundColor: Theme.colors.accent,
        paddingVertical: 24,
        paddingHorizontal: cardPadding,
        gap: 20,
      }}
    >
      <Text
        weight="bold"
        size="xl"
        color="bg"
        style={{
          textTransform: 'uppercase',
          letterSpacing: 3,
          marginBottom: 4,
        }}
      >
        {title}
      </Text>

      {items.map((item, index) => (
        <Pressable
          key={item.id}
          onPress={() =>
            navigation.navigate(item.target.screen, item.target.params)
          }
          style={{ marginBottom: 12 }}
        >
          <Image
            source={item.image}
            style={{ width: '100%', height: imageHeight, resizeMode: 'cover' }}
          />

          <View
            style={{
              backgroundColor: Theme.colors.bg,
              alignItems: 'center',
              justifyContent: 'center',
              paddingVertical: 14,
            }}
          >
            <Text
              weight="medium"
              size="md"
              color="accent"
              style={{ letterSpacing: 1 }}
            >
              {item.title}
            </Text>
          </View>
        </Pressable>
      ))}
    </View>
  );
}
