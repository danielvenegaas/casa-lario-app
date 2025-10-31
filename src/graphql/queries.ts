import { gql } from '@apollo/client';

export const SEARCH_PRODUCTS = gql`
  query Search($input: SearchInput!) {
    search(input: $input) {
      totalItems
      items {
        productId
        productVariantId
        productName
        slug
        priceWithTax {
          ... on SinglePrice {
            value
          }
          ... on PriceRange {
            min
            max
          }
        }
        price {
          ... on SinglePrice {
            value
          }
          ... on PriceRange {
            min
            max
          }
        }
        productAsset {
          preview
        }
      }
    }
  }
`;

export const GET_COLLECTION_BY_SLUG = gql`
  query CollectionBySlug($slug: String!) {
    collection(slug: $slug) {
      id
    }
  }
`;

export const GET_PRODUCT = gql`
  query Product($slug: String!) {
    product(slug: $slug) {
      id
      name
      description
      variants {
        id
        name
        priceWithTax
      }
      featuredAsset {
        preview
      }
      assets {
        preview
      }
    }
  }
`;

export const ADD_ITEM_TO_ORDER = gql`
  mutation AddItemToOrder($productVariantId: ID!, $quantity: Int!) {
    addItemToOrder(productVariantId: $productVariantId, quantity: $quantity) {
      ... on Order {
        id
        totalWithTax
        lines {
          id
          quantity
          productVariant {
            id
            name
          }
        }
      }
      ... on ErrorResult {
        errorCode
        message
      }
    }
  }
`;
