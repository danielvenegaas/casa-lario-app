import React, { useMemo } from 'react';
import { Image, ScrollView, View } from 'react-native';
import { GET_PRODUCT, ADD_ITEM_TO_ORDER } from '../graphql/queries';
import Text from '../components/ui/Text';
import Button from '../components/ui/Button';
import { Theme } from '../theme';
import { useMutation, useQuery } from '@apollo/client/react';

type Props = { route: { params: { slug: string } } };

const formatBRL = (v: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(
    v / 100,
  );

export default function ProductScreen({ route }: Props) {
  const { slug } = route.params;
  const { data, loading } = useQuery(GET_PRODUCT, { variables: { slug } });
  const [addItem, { loading: adding }] = useMutation(ADD_ITEM_TO_ORDER);

  const product = data?.product;
  const firstVariant = useMemo(() => product?.variants?.[0], [product]);

  const handleAddToCart = async () => {
    if (!firstVariant) return;
    try {
      await addItem({
        variables: { productVariantId: firstVariant.id, quantity: 1 },
      });
      // TODO: integrar com estado da sacola; por enquanto alert
      alert('Produto adicionado à sacola!');
    } catch (e) {
      alert('Não foi possível adicionar à sacola.');
    }
  };

  if (loading) {
    return (
      <View style={{ padding: 16 }}>
        <Text>Carregando…</Text>
      </View>
    );
  }
  if (!product) {
    return (
      <View style={{ padding: 16 }}>
        <Text>Produto não encontrado.</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      {!!product.featuredAsset?.preview && (
        <Image
          source={{ uri: product.featuredAsset.preview }}
          style={{
            width: '100%',
            aspectRatio: 1,
            borderRadius: Theme.radii.lg,
          }}
        />
      )}

      <Text weight="bold" size="2xl" style={{ marginTop: 12 }}>
        {product.name}
      </Text>

      {firstVariant && (
        <Text size="lg" style={{ marginTop: 4 }}>
          {formatBRL(firstVariant.priceWithTax)}
        </Text>
      )}

      <Button
        title={adding ? 'Adicionando…' : 'Comprar'}
        onPress={handleAddToCart}
        style={{ marginTop: 12 }}
      />

      {!!product.description && (
        <Text style={{ marginTop: 16, lineHeight: 22 }}>
          {product.description}
        </Text>
      )}
    </ScrollView>
  );
}
