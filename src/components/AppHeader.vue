<script setup>
import { storeToRefs } from "pinia";
import { useQueueStore } from "../stores/collection.js";

const { count, minutes } = storeToRefs(useQueueStore());
</script>

<template>
<header class="header">
        <div class="header__container">
            <h1 class="header__logo">EchoCast</h1>
            <p class="header__subtitle">Каталог подкастов обо всём, что звучит в вашей голове</p>
            <nav class="nav">
                <ul class="nav__list">
                    <li class="nav__item"><RouterLink to="/" class="nav__link">Главная</RouterLink></li>
                    <li class="nav__item"><RouterLink to="/catalog" class="nav__link">Каталог</RouterLink></li>
                    <li class="nav__item">
                        <RouterLink to="/collection" class="nav__link">
                            Очередь прослушивания ({{ count }}, {{ minutes }} мин)
                        </RouterLink>
                    </li>
                    <li class="nav__item"><RouterLink to="/checkout" class="nav__link">Купить подписку</RouterLink></li>
                </ul>
            </nav>
        </div>
    </header>
</template>

<style lang="scss" scoped>
@use '../assets/scss/variables' as *;
.header {
  background-color: $color-white;
  border-bottom: 1px solid $color-border;
  padding: $spacing-md;

  &__container {
    max-width: 1200px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: $spacing-sm;
  }

  &__logo {
    margin: 0;
    font-size: 28px;
    color: $color-primary;
  }

  &__subtitle {
    color: $color-gray;
    margin: 0;
    font-size: 14px;
  }
}
.nav {
  &__list {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-wrap: wrap;
    gap: $spacing-md;
  }

  &__item {
    margin: 0;
  }

  &__link {
    font-weight: bold;
    display: inline-block;
    padding: $spacing-xs 0;

    &.router-link-exact-active {
      color: $color-dark;
      text-decoration: underline;
    }
  }
}
</style>
