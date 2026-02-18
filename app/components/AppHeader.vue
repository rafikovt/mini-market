<template>
  <header class="header">
    <div class="header__container container">
      <a href="#" class="header__logo">
        <span class="header__logo-icon"></span>
      </a>
      <nav class="header__nav">
        <a href="#" class="header__nav-link">Мужчинам</a>
        <a href="#" class="header__nav-link">Женщинам</a>
        <NuxtLink to="/catalog" class="header__nav-link">Каталог</NuxtLink>
        <a href="#" class="header__nav-link">Доставка</a>
        <a href="#" class="header__nav-link">Блог</a>
        <a href="#" class="header__nav-link">О нас</a>
      </nav>
      <button class="header__burger" aria-label="Меню">
        <span class="header__burger-line"></span>
        <span class="header__burger-line"></span>
        <span class="header__burger-line"></span>
      </button>
    </div>
  </header>
</template>

<style lang="scss" scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: $color-white;
  border-bottom: 1px solid $color-border;

  @media (max-width: $breakpoint-mobile) {
    border-bottom: none;
  }

  &__container {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    height: 60px;
  }

  &__logo {
    display: flex;
    align-items: center;
    flex-shrink: 0;
  }

  &__logo-icon {
    display: block;
    width: 40px;
    height: 40px;
    background-color: $color-primary;
  }

  &__nav {
    display: flex;
    align-items: center;
    gap: 4px;
    background-color: $color-bg-light;

    @media (max-width: $breakpoint-mobile) {
      display: none;
    }
  }

  &__nav-link {
    padding: 6px 12px;
    font-size: 14px;
    color: $color-text;
    text-decoration: none;
    border-radius: 4px;
    transition: border-color 0.2s, background-color 0.2s;
    white-space: nowrap;

    &:hover {
      background-color: $color-bg-light;
    }

    &.router-link-active {
      background-color: $color-bg-light;
    }
  }

  &__burger {
    display: none;
    grid-column: 3;
    justify-self: end;
    flex-direction: column;
    justify-content: center;
    gap: 5px;
    width: 32px;
    height: 32px;
    background: none;
    border: none;
    cursor: pointer;
    padding: 0;

    @media (max-width: $breakpoint-mobile) {
      display: flex;
    }
  }

  &__burger-line {
    display: block;
    width: 100%;
    height: 2px;
    background-color: $color-text;
  }
}
</style>
