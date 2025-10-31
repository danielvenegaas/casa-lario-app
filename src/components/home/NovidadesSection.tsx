import React from 'react';
import { View, FlatList } from 'react-native';
import { useQuery } from '@apollo/client/react';
import Text from '../ui/Text';
import ProductCard from '../ProductCard';
import { Theme } from '../../theme';
import { GET_COLLECTION_BY_SLUG, SEARCH_PRODUCTS } from '../../graphql/queries';
import { useNavigation } from '@react-navigation/native';

type Props = {
  slug?: string;
  take?: number;
  title?: string;
};

type SearchItem = {
  productId?: string | number;
  productVariantId?: string | number | null;
  slug: string;
  productName?: string;
};

type SearchResponse = {
  search: {
    items: SearchItem[];
    totalItems: number;
  } | null;
};

type CollectionResponse = {
  collection: { id: string } | null;
};

export default function NovidadesSection({
  slug = 'novidades',
  take = 10,
  title = 'NOVIDADES',
}: Props) {
  const navigation: any = useNavigation();

  const { data: colData } = useQuery<CollectionResponse>(
    GET_COLLECTION_BY_SLUG,
    {
      variables: { slug },
    },
  );
  const collectionId = colData?.collection?.id ?? null;

  const { data, loading, error, fetchMore } = useQuery<SearchResponse>(
    SEARCH_PRODUCTS,
    {
      variables: {
        input: {
          term: '',
          take,
          skip: 0,
          groupByProduct: true,
          ...(collectionId ? { collectionId } : {}),
        },
      },
      notifyOnNetworkStatusChange: true,
    },
  );

  const items = data?.search?.items ?? [];

  if (error) {
    return (
      <View style={{ padding: 16 }}>
        <Text weight="bold">
          Não foi possível carregar {title.toLowerCase()}.
        </Text>
        <Text size="sm" color="muted">
          {String(error.message || error)}
        </Text>
      </View>
    );
  }

  return (
    <View style={{ padding: 16 }}>
      <Text
        weight="bold"
        size="lg"
        style={{ marginBottom: 12, textTransform: 'uppercase' }}
      >
        {title}
      </Text>

      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={items}
        keyExtractor={(item: any) =>
          String(item.productVariantId ?? item.productId ?? item.slug)
        }
        ItemSeparatorComponent={() => <View style={{ width: 12 }} />}
        renderItem={({ item }) => (
          <ProductCard
            item={item}
            onPress={() => navigation.navigate('Product', { slug: item.slug })}
          />
        )}
        ListEmptyComponent={
          <View style={{ paddingVertical: 24 }}>
            <Text>{loading ? 'Carregando…' : 'Nenhum produto encontrado'}</Text>
          </View>
        }
        onEndReachedThreshold={0.5}
        onEndReached={() => {
          if (loading || !data?.search) return;
          const current = items.length;
          const total = data.search.totalItems ?? 0;
          if (current >= total) return;
          fetchMore({
            variables: {
              input: {
                term: '',
                take,
                skip: current,
                groupByProduct: true,
                ...(collectionId ? { collectionId } : {}),
              },
            },
          });
        }}
        contentContainerStyle={{ paddingRight: 4 }}
        style={{ marginRight: -4 }}
      />
    </View>
  );
}
