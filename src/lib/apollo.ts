import { ApolloClient, InMemoryCache, createHttpLink } from '@apollo/client';

// Resolve Vendure API URL from environment variables;
// supports Expo (`EXPO_PUBLIC_`) and Next.js-style (`NEXT_PUBLIC_`) prefixes.
const apiUrl =
  process.env.EXPO_PUBLIC_SHOP_API_URL ||
  process.env.NEXT_PUBLIC_SHOP_API_URL ||
  process.env.SHOP_API_URL ||
  '';

if (!apiUrl) {
  console.warn('Nenhuma URL de API encontrada nas variáveis de ambiente.');
}

const httpLink = createHttpLink({ uri: apiUrl });

export const client = new ApolloClient({
  link: httpLink,
  cache: new InMemoryCache(),
});
