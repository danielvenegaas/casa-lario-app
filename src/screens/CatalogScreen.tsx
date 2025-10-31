import React, { useCallback } from 'react';
import { FlatList, RefreshControl, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SEARCH_PRODUCTS } from '../graphql/queries';
import ProductCard from '../components/ProductCard';
import Text from '../components/ui/Text';
import { useQuery } from '@apollo/client/react';

type SinglePrice = { value: number };
type PriceRange = { min: number; max: number };

type SearchItem = {
  productId: string | number;
  productVariantId?: string | number | null;
  slug: string;
  productName?: string;
  productAsset?: { preview?: string | null } | null;
  priceWithTax?: (SinglePrice | PriceRange) | null;
};

type SearchResult = {
  search: {
    items: SearchItem[];
    totalItems: number;
  } | null;
};

export default function CatalogScreen() {
  const navigation: any = useNavigation();

  const { data, loading, error, fetchMore, refetch } =
    useQuery<SearchResult>(SEARCH_PRODUCTS, {
      variables: { input: { term: '', take: 20, skip: 0 } },
      notifyOnNetworkStatusChange: true,
    });

  const items = data?.search?.items ?? [];
  const total = data?.search?.totalItems ?? 0;

  const onEnd = useCallback(() => {
    if (loading) return;
    if (items.length >= total) return;
    fetchMore({
      variables: { input: { term: '', take: 20, skip: items.length } },
    });
  }, [loading, items.length, total, fetchMore]);

  if (error) {
    return (
      <View style={{ padding: 16, gap: 12 }}>
        <Text weight="bold">Falha ao carregar produtos</Text>
        <Text size="sm" color="muted">
          {String(error.message || error)}
        </Text>
        <Text size="sm">
          Verifique a variável{' '}
          <Text weight="bold">EXPO_PUBLIC_SHOP_API_URL</Text> no .env.
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      data={items}
      keyExtractor={(it) =>
        String(it.productVariantId ?? it.productId ?? it.slug)
      }
      numColumns={2}
      contentContainerStyle={{ padding: 16, gap: 12 }}
      columnWrapperStyle={{ gap: 12 }}
      onEndReachedThreshold={0.2}
      onEndReached={onEnd}
      refreshControl={
        <RefreshControl
          refreshing={loading && items.length === 0}
          onRefresh={() => refetch()}
        />
      }
      renderItem={({ item }) => (
        <ProductCard
          item={item}
          onPress={() => navigation.navigate('Product', { slug: item.slug })}
        />
      )}
      ListEmptyComponent={
        <View style={{ padding: 24, alignItems: 'center' }}>
          <Text weight="medium">
            {loading ? 'Carregando…' : 'Nenhum produto'}
          </Text>
        </View>
      }
    />
  );
}
