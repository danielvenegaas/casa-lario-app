import React, { useMemo, useRef, useState } from 'react';
import {
  View,
  Image,
  Pressable,
  TextInput,
  LayoutAnimation,
  Platform,
  UIManager,
  StyleProp,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Text from '../ui/Text';
import { Theme } from '../../theme';

type Props = {
  onMenu?: () => void;
  onSearchSubmit?: (term: string) => void;
  onAccount?: () => void;
  onCart?: () => void;
  variant?: 'light' | 'dark';
  style?: StyleProp<ViewStyle>;
};

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function Header({
  onMenu,
  onSearchSubmit,
  onAccount,
  onCart,
  variant = 'light',
  style,
}: Props) {
  const { top } = useSafeAreaInsets();
  const safeTop = Math.max(top, 16);
  const [searchOpen, setSearchOpen] = useState(false);
  const [term, setTerm] = useState('');
  const inputRef = useRef<TextInput>(null);

  const iconColor = useMemo(
    () => (variant === 'dark' ? Theme.colors.bg : Theme.colors.primary),
    [variant],
  );

  const logoSource = useMemo(
    () =>
      variant === 'dark'
        ? require('../../../assets/logo-casa-lario-dark.png')
        : require('../../../assets/logo-principal.png'),
    [variant],
  );

  const toggleSearch = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setSearchOpen((prev) => {
      const next = !prev;
      if (!next) {
        setTerm('');
        onSearchSubmit?.('');
      }
      return next;
    });
    requestAnimationFrame(() => {
      if (!searchOpen) {
        inputRef.current?.focus();
      }
    });
  };

  const handleSearch = () => {
    onSearchSubmit?.(term.trim());
  };

  return (
    <View
      style={[
        {
          backgroundColor:
            variant === 'dark' ? 'transparent' : Theme.colors.bg,
          borderBottomWidth: variant === 'dark' ? 0 : 1,
          borderBottomColor: Theme.colors.border,
          paddingHorizontal: 16,
          paddingTop: safeTop,
          paddingBottom: searchOpen ? 12 : 16,
          gap: 12,
          zIndex: 100,
        },
        style,
      ]}
    >
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Pressable onPress={onMenu} hitSlop={10} style={{ padding: 6 }}>
          <Ionicons name="menu" size={22} color={iconColor} />
        </Pressable>

        <Image
          source={logoSource}
          style={{ width: 170, height: 36, resizeMode: 'contain' }}
        />

        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
          <Pressable onPress={toggleSearch} hitSlop={10} style={{ padding: 6 }}>
            <Ionicons
              name={variant === 'dark' ? 'search' : 'search-outline'}
              size={22}
              color={iconColor}
            />
          </Pressable>
          <Pressable onPress={onAccount} hitSlop={10} style={{ padding: 6 }}>
            <Ionicons
              name={variant === 'dark' ? 'person' : 'person-outline'}
              size={22}
              color={iconColor}
            />
          </Pressable>
          <Pressable onPress={onCart} hitSlop={10} style={{ padding: 6 }}>
            <Ionicons
              name={variant === 'dark' ? 'bag' : 'bag-outline'}
              size={22}
              color={iconColor}
            />
          </Pressable>
        </View>
      </View>

      {searchOpen && (
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor:
              variant === 'dark' ? 'rgba(0,0,0,0.35)' : Theme.colors.bg,
            borderWidth: 1,
            borderColor:
              variant === 'dark'
                ? 'rgba(255,255,255,0.35)'
                : Theme.colors.border,
            borderRadius: Theme.radii.md,
            paddingHorizontal: 12,
          }}
        >
          <Ionicons
            name="search"
            size={20}
            color={variant === 'dark' ? 'rgba(255,255,255,0.7)' : Theme.colors.muted}
            style={{ marginRight: 8 }}
          />
          <TextInput
            ref={inputRef}
            value={term}
            onChangeText={setTerm}
            onSubmitEditing={handleSearch}
            returnKeyType="search"
            placeholder="Buscar produtos"
            placeholderTextColor={
              variant === 'dark'
                ? 'rgba(255,255,255,0.7)'
                : Theme.colors.muted
            }
            style={{
              flex: 1,
              height: 44,
              fontSize: 16,
              color: variant === 'dark' ? Theme.colors.bg : Theme.colors.text,
            }}
          />
          {term.length > 0 && (
            <Pressable
              onPress={() => {
                setTerm('');
                onSearchSubmit?.('');
              }}
              hitSlop={10}
            >
              <Ionicons
                name="close-circle"
                size={22}
                color={
                  variant === 'dark'
                    ? 'rgba(255,255,255,0.7)'
                    : Theme.colors.muted
                }
              />
            </Pressable>
          )}
        </View>
      )}
    </View>
  );
}
