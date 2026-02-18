<script setup lang="ts">
useHead({ title: 'Главная' })
</script>

<template>
  <div class="home">
    <div class="home__container container">
      <h1 class="home__title">ТЕСТОВОЕ ЗАДАНИЕ</h1>
      <NuxtLink to="/catalog" class="home__btn btn btn--primary">В каталог</NuxtLink>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.home {
  display: flex;
  align-items: center;
  min-height: calc(100vh - 60px - 200px);

  &__container {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 24px;
  }

  &__title {
    margin: 0;
    font-size: clamp(32px, 5vw, 64px);
    font-weight: 700;
    letter-spacing: -0.02em;
    text-transform: uppercase;
  }
}
</style>
