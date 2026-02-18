<script setup lang="ts">
import type { ProductsResponse, Product } from '~/types/product'

useHead({ title: 'Каталог' })

const LIMIT = 8

const products = ref<Product[]>([])
const currentPage = ref(1)
const totalPages = ref(1)
const loading = ref(false)
const error = ref(false)

const hasMore = computed(() => currentPage.value < totalPages.value)

const { data, error: ssrError } = await useFetch<ProductsResponse>(
  `https://test-task-api.tapir.ws/products?page=1&limit=${LIMIT}`
)

if (data.value) {
  products.value = data.value.products
  totalPages.value = data.value.totalPages
  currentPage.value = data.value.currentPage
}

async function loadMore() {
  if (loading.value) return
  loading.value = true
  error.value = false

  try {
    const nextPage = currentPage.value + 1
    const res = await $fetch<ProductsResponse>(
      `https://test-task-api.tapir.ws/products?page=${nextPage}&limit=${LIMIT}`
    )
    products.value = [...products.value, ...res.products]
    totalPages.value = res.totalPages
    currentPage.value = res.currentPage
  } catch {
    error.value = true
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="catalog">
    <div class="catalog__container container">
      <h1 class="catalog__title">КАТАЛОГ</h1>

      <div class="catalog__grid">
        <ProductCard
          v-for="product in products"
          :key="product.id"
          :product="product"
        />
      </div>

      <div class="catalog__footer">
        <div v-if="loading" class="catalog__loading">Загрузка...</div>

        <div v-else-if="error" class="catalog__error">
          <p class="catalog__error-text">Произошла ошибка, попробуйте позже</p>
          <button class="btn btn--outline" @click="loadMore">Повторить</button>
        </div>

        <button
          v-else-if="hasMore"
          class="btn btn--outline catalog__show-more"
          @click="loadMore"
        >
          Показать ещё
        </button>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.catalog {
  padding: 40px 0 60px;

  &__title {
    margin: 0 0 32px;
    font-size: clamp(24px, 4vw, 40px);
    font-weight: 700;
    text-transform: uppercase;
    text-align: center;
    letter-spacing: -0.02em;
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 24px 20px;

    @media (max-width: $breakpoint-tablet) {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 20px 16px;
    }

    @media (max-width: $breakpoint-mobile) {
      grid-template-columns: repeat(2, minmax(150px, 1fr));
      gap: 16px 12px;
    }
  }

  &__footer {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-top: 48px;
    min-height: 48px;
  }

  &__loading {
    font-size: 16px;
    color: $color-text-secondary;
  }

  &__error {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
  }

  &__error-text {
    margin: 0;
    font-size: 16px;
    color: $color-text-secondary;
  }

  &__show-more {
    min-width: 200px;
  }
}
</style>
