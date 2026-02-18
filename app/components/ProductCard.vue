<script setup lang="ts">
import type { Product } from '~/types/product'

const props = defineProps<{
  product: Product
}>()

const priceX2 = computed(() => Math.ceil(props.product.price / 2))

const formatPrice = (price: number) => price.toLocaleString('ru-RU')
</script>

<template>
  <a href="#" class="product-card">
    <div class="product-card__image-wrap">
      <img
        :src="product.image"
        :alt="product.name"
        class="product-card__image"
        loading="lazy"
      />
      <button
        class="product-card__favorite"
        aria-label="Добавить в избранное"
        @click.prevent
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 21.35L10.55 20.03C5.4 15.36 2 12.27 2 8.5C2 5.41 4.42 3 7.5 3C9.24 3 10.91 3.81 12 5.08C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.41 22 8.5C22 12.27 18.6 15.36 13.45 20.03L12 21.35Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
        </svg>
      </button>
    </div>
    <div class="product-card__info">
      <div class="product-card__prices">
        <span class="product-card__price">{{ formatPrice(product.price) }} ₽</span>
        <span class="product-card__price-x2">{{ formatPrice(priceX2) }} ₽ × 2</span>
      </div>
      <p class="product-card__name">{{ product.name }}</p>
    </div>
  </a>
</template>

<style lang="scss" scoped>
.product-card {
  display: flex;
  flex-direction: column;
  text-decoration: none;
  color: inherit;

  &__image-wrap {
    position: relative;
    aspect-ratio: 1 / 1;
    overflow: hidden;
    background-color: #fff;
  }

  &__image {
    width: 100%;
    height: 100%;
    object-fit: contain;
    transition: transform 0.3s;

    .product-card:hover & {
      transform: scale(1.03);
    }
  }

  &__favorite {
    position: absolute;
    top: 8px;
    right: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    background: none;
    border: none;
    cursor: pointer;
    color: $color-text;
    padding: 0;

    &:hover {
      color: $color-primary;
    }
  }

  &__info {
    padding: 8px 0 0;
  }

  &__prices {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
    margin-bottom: 4px;
  }

  &__price {
    font-size: 16px;
    font-weight: 700;
    color: $color-text;
  }

  &__price-x2 {
    display: inline-block;
    padding: 2px 6px;
    font-size: 12px;
    font-weight: 500;
    color: $color-white;
    background-color: $color-dark;
    border-radius: 2px;
    white-space: nowrap;
  }

  &__name {
    margin: 0;
    font-size: 13px;
    color: $color-text-secondary;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
}
</style>
