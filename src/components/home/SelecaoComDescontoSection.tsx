import React, { useMemo } from 'react';
import { View, FlatList, Image, Pressable } from 'react-native';
import Text from '../ui/Text';
import { Theme } from '../../theme';
import { useNavigation } from '@react-navigation/native';
import { useQuery } from '@apollo/client/react';
import { SEARCH_PRODUCTS } from '../../graphql/queries';

type SearchItem = {
  productId: string | number;
  slug: string;
  productName?: string;
  productAsset?: { preview?: string | null } | null;
  priceWithTax?: { value?: number; min?: number; max?: number } | null;
  price?: { value?: number; min?: number; max?: number } | null;
};

type SearchResult = {
  search: {
    items: SearchItem[];
  } | null;
};

const installments = 10;

const resolvePrice = (price?: { value?: number; min?: number | null; max?: number | null } | null) => {
  if (!price) return null;
  if (typeof price.value === 'number') return price.value;
  if (typeof price.min === 'number') return price.min;
  return null;
};

export default function SelecaoComDescontoSection() {
  const navigation: any = useNavigation();

  const { data, loading } = useQuery<SearchResult>(SEARCH_PRODUCTS, {
    variables: {
      input: {
        term: '',
        take: 20,
        skip: 0,
        groupByProduct: true,
        sort: { priceWithTax: 'ASC' as const },
      },
    },
    notifyOnNetworkStatusChange: true,
  });

  const items = useMemo(() => {
    const source = data?.search?.items ?? [];
    return source.filter((product) => {
      const withTax = resolvePrice(product.priceWithTax);
      const basePrice = resolvePrice(product.price);
      return Boolean(withTax && basePrice && withTax < basePrice);
    });
  }, [data]);

  return (
    <View style={{ padding: 16, backgroundColor: Theme.colors.bg }}>
      <Text
        weight="bold"
        size="lg"
        style={{
          textTransform: 'uppercase',
          color: Theme.colors.accent,
          marginBottom: 12,
          letterSpacing: 2,
        }}
      >
        Seleção com Desconto
      </Text>

      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={items}
        keyExtractor={(item) => String(item.productId)}
        ItemSeparatorComponent={() => <View style={{ width: 12 }} />}
        renderItem={({ item }) => {
          const withTax = resolvePrice(item.priceWithTax);
          const basePrice = resolvePrice(item.price);
          const discount = withTax && basePrice ? Math.round(100 - (withTax / basePrice) * 100) : 0;
          const installmentPrice = withTax ? withTax / installments / 100 : null;

          return (
            <Pressable
              onPress={() => navigation.navigate('Product', { slug: item.slug })}
              style={{ width: 220 }}
            >
              {discount > 0 && (
                <View
                  style={{
                    position: 'absolute',
                    zIndex: 1,
                    top: 8,
                    left: 8,
                    backgroundColor: Theme.colors.accent,
                    paddingHorizontal: 8,
                    paddingVertical: 4,
                    borderRadius: Theme.radii.sm,
                  }}
                >
                  <Text color="bg" weight="bold" size="xs">
                    {discount}% OFF
                  </Text>
                </View>
              )}

              {item.productAsset?.preview ? (
                <Image
                  source={{ uri: item.productAsset.preview }}
                  style={{ width: '100%', aspectRatio: 1, resizeMode: 'cover' }}
                />
              ) : (
                <View
                  style={{
                    width: '100%',
                    aspectRatio: 1,
                    backgroundColor: Theme.colors.surface,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Text color="muted">sem imagem</Text>
                </View>
              )}

              <View style={{ marginTop: 8 }}>
                <Text numberOfLines={2} weight="medium">
                  {item.productName}
                </Text>
                {basePrice && (
                  <Text
                    size="sm"
                    color="muted"
                    style={{ textDecorationLine: 'line-through', marginTop: 2 }}
                  >
                    R$ {(basePrice / 100).toFixed(2)}
                  </Text>
                )}
                {withTax && (
                  <Text weight="bold" color="accent" style={{ marginTop: 2 }}>
                    R$ {(withTax / 100).toFixed(2)}
                  </Text>
                )}
                {installmentPrice && (
                  <Text size="xs" color="muted" style={{ marginTop: 2 }}>
                    até {installments}x R$ {installmentPrice.toFixed(2)}
                  </Text>
                )}
              </View>
            </Pressable>
          );
        }}
        ListEmptyComponent={
          <View style={{ paddingVertical: 24 }}>
            <Text>{loading ? 'Carregando…' : 'Nenhum produto com desconto'}</Text>
          </View>
        }
        contentContainerStyle={{ paddingRight: 4 }}
      />

      <Pressable
        onPress={() => navigation.navigate('Catalog')}
        style={{
          marginTop: 24,
          alignSelf: 'center',
          backgroundColor: Theme.colors.accent,
          paddingHorizontal: 32,
          paddingVertical: 12,
        }}
      >
        <Text color="bg" weight="medium">
          ver todos
        </Text>
      </Pressable>
    </View>
  );
}
