<template>
  <footer class="footer">
    <div class="footer__container container">
      <div class="footer__col">
        <p class="footer__col-title">Каталог</p>
        <ul class="footer__list">
          <li><a href="#" class="footer__link">Все бренды</a></li>
          <li><a href="#" class="footer__link">Nike</a></li>
          <li><a href="#" class="footer__link">Adidas</a></li>
          <li><a href="#" class="footer__link">Puma</a></li>
          <li><a href="#" class="footer__link">New Balance</a></li>
        </ul>
      </div>
      <div class="footer__col">
        <p class="footer__col-title">Помощь</p>
        <ul class="footer__list">
          <li><a href="#" class="footer__link">Доставка</a></li>
          <li><a href="#" class="footer__link">Заказ и оплата</a></li>
          <li><a href="#" class="footer__link">Обмен и Возврат</a></li>
          <li><a href="#" class="footer__link">F. A. Q.</a></li>
        </ul>
      </div>
      <div class="footer__col">
        <p class="footer__col-title">Информация</p>
        <ul class="footer__list">
          <li><a href="#" class="footer__link">Преимущества</a></li>
          <li><a href="#" class="footer__link">Гарантия и безопасность</a></li>
          <li><a href="#" class="footer__link">Индивидуальный заказ</a></li>
          <li><a href="#" class="footer__link">Акции</a></li>
        </ul>
      </div>
      <div class="footer__col">
        <p class="footer__col-title">Компания</p>
        <ul class="footer__list">
          <li><a href="#" class="footer__link">О нас</a></li>
          <li><a href="#" class="footer__link">Блог</a></li>
          <li><a href="#" class="footer__link">Отзывы</a></li>
          <li><a href="#" class="footer__link">Контакты</a></li>
        </ul>
      </div>
    </div>
  </footer>
</template>

<style lang="scss" scoped>
.footer {
  background-color: $color-dark;
  margin-top: auto;

  &__container {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 32px;
    padding-top: 40px;
    padding-bottom: 40px;

    @media (max-width: $breakpoint-tablet) {
      grid-template-columns: repeat(2, 1fr);
    }

    @media (max-width: $breakpoint-mobile) {
      grid-template-columns: repeat(2, 1fr);
      gap: 24px;
    }
  }

  &__col-title {
    margin: 0 0 16px;
    font-size: 14px;
    color: $color-gray;
  }

  &__list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  &__link {
    font-size: 14px;
    color: $color-white;
    text-decoration: none;
    transition: opacity 0.2s;

    &:hover {
      opacity: 0.7;
    }
  }
}
</style>
