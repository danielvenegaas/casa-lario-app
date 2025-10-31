import React, { useRef, useState, useEffect, useCallback } from 'react';
import {
  View,
  Image,
  FlatList,
  Animated,
  Dimensions,
  NativeScrollEvent,
  NativeSyntheticEvent,
  StyleSheet,
} from 'react-native';
import Text from '../ui/Text';
import { Theme } from '../../theme';
import type { ImageSourcePropType } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

type Slide = {
  id: string;
  image: ImageSourcePropType;
  title?: string;
  subtitle?: string;
};

type Props = {
  slides: ReadonlyArray<Slide>;
  autoPlayMs?: number;
};

export default function HeroCarousel({ slides, autoPlayMs = 4500 }: Props) {
  const listRef = useRef<FlatList<any>>(null);
  const [index, setIndex] = useState(0);
  const fadeAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      const next = (index + 1) % slides.length;
      listRef.current?.scrollToIndex({ index: next, animated: true });
      setIndex(next);
    }, autoPlayMs);

    return () => clearInterval(timer);
  }, [index, slides.length, autoPlayMs]);

  const onMomentumEnd = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      const newIndex = Math.round(e.nativeEvent.contentOffset.x / width);
      setIndex(newIndex);
    },
    [],
  );

  useEffect(() => {
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 0.85,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 250,
        useNativeDriver: true,
      }),
    ]).start();
  }, [index, fadeAnim]);

  return (
    <View>
      <FlatList
        ref={listRef}
        data={slides}
        keyExtractor={(s) => s.id}
        renderItem={({ item }) => (
          <Animated.View style={{ width, height: 260, opacity: fadeAnim }}>
            <Image
              source={item.image}
              style={{ width: '100%', height: '100%' }}
              resizeMode="cover"
            />
            <LinearGradient
              colors={['rgba(0,0,0,0.05)', 'rgba(0,0,0,0.45)']}
              style={StyleSheet.absoluteFillObject}
            />
            {(item.title || item.subtitle) && (
              <View
                style={{
                  position: 'absolute',
                  left: 24,
                  right: 24,
                  bottom: 28,
                  alignItems: 'center',
                }}
              >
                {!!item.title && (
                  <Text
                    weight="bold"
                    size="2xl"
                    color="bg"
                    style={{
                      letterSpacing: 1.5,
                      textTransform: 'uppercase',
                      textAlign: 'center',
                    }}
                  >
                    {item.title}
                  </Text>
                )}
                {!!item.subtitle && (
                  <Text color="bg" style={{ marginTop: 6, textAlign: 'center' }}>
                    {item.subtitle}
                  </Text>
                )}
              </View>
            )}
          </Animated.View>
        )}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={16}
        onMomentumScrollEnd={onMomentumEnd}
      />

      <View
        style={{
          position: 'absolute',
          bottom: 10,
          width: '100%',
          alignItems: 'center',
        }}
      >
        <View style={{ flexDirection: 'row', gap: 6 }}>
          {slides.map((_, i) => (
            <View
              key={i}
              style={{
                width: i === index ? 8 : 6,
                height: i === index ? 8 : 6,
                borderRadius: 8,
                backgroundColor: i === index
                  ? Theme.colors.bg
                  : 'rgba(255,255,255,0.6)',
              }}
            />
          ))}
        </View>
      </View>
    </View>
  );
}
