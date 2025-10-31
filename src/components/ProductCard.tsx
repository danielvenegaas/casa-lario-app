// src/components/ProductCard.tsx
import React, { useMemo } from 'react';
import { View, Image, Pressable, Platform } from 'react-native';
import Text from './ui/Text';
import { Theme } from '../theme';

type Props = {
  item: any;
  onPress: () => void;
};

const formatBRL = (cents: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(
    (cents ?? 0) / 100,
  );

export default function ProductCard({ item, onPress }: Props) {
  const priceCents = (() => {
    const p = item?.priceWithTax;
    if (!p) return null;
    if (typeof p.value === 'number') return p.value;
    if (
      typeof p.min === 'number' &&
      typeof p.max === 'number' &&
      p.min === p.max
    )
      return p.min;
    return null; // range – mostramos faixa no texto abaixo
  })();

  const priceText = useMemo(() => {
    const p = item?.priceWithTax;
    if (!p) return 'R$ 0,00';
    if (typeof p.value === 'number') return formatBRL(p.value);
    if (typeof p.min === 'number' && typeof p.max === 'number') {
      const min = formatBRL(p.min);
      const max = formatBRL(p.max);
      return min === max ? min : `${min} – ${max}`;
    }
    return 'R$ 0,00';
  }, [item]);

  const installmentText = useMemo(() => {
    if (!priceCents) return null;
    const installments = 10; // pode vir de config
    const per = priceCents / installments;
    return `até ${installments}x ${formatBRL(per)}`;
  }, [priceCents]);

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${item?.productName} por ${priceText}`}
      android_ripple={{ color: 'rgba(0,0,0,0.06)', borderless: false }}
      style={{
        width: 240,
        backgroundColor: 'transparent',
        padding: 0,
      }}
    >
      {item?.productAsset?.preview ? (
        <Image
          source={{ uri: item.productAsset.preview }}
          style={{
            width: '100%',
            aspectRatio: 1,
          }}
        />
      ) : (
        <View
          style={{
            width: '100%',
            aspectRatio: 1,
            backgroundColor: '#e5e5e5',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Text color="muted">sem imagem</Text>
        </View>
      )}

      <Text weight="bold" numberOfLines={2} style={{ marginTop: 8 }}>
        {item?.productName}
      </Text>

      <Text style={{ marginTop: 4 }}>{priceText}</Text>

      {installmentText && (
        <Text size="xs" color="muted" style={{ marginTop: 2 }}>
          {installmentText}
        </Text>
      )}
    </Pressable>
  );
}
