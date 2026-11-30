<script setup>
defineProps({ categories: { type: Array, required: true } });
const query = defineModel("query", { type: String, required: true });
const category = defineModel("category", { type: String, required: true });
const sort = defineModel("sort", { type: String, required: true });
const onlyNew = defineModel("onlyNew", { type: Boolean, required: true });
</script>

<template>
    <fieldset class="filters">
        <legend class="filters__legend">Фильтры каталога</legend>
        <div class="filters__grid">
            <label class="filters__field">
                Название шоу или тема выпуска
                <input v-model.trim="query" type="search" placeholder="Например, фотография">
            </label>
            <div class="filters__field">
                <label for="catalog-category">Категория</label>
                <select id="catalog-category" v-model="category">
                    <option value="">Все категории</option>
                    <option v-for="item in categories" :key="item" :value="item">{{ item }}</option>
                </select>
            </div>
            <div class="filters__field">
                <label for="catalog-sort">Сортировка</label>
                <select id="catalog-sort" v-model="sort">
                    <option value="">По умолчанию</option>
                    <option value="listensCount">По прослушиваниям</option>
                    <option value="durationMinutes">По длительности</option>
                </select>
            </div>
        </div>
        <label class="filters__toggle"><input v-model="onlyNew" type="checkbox"> Только новые выпуски</label>
    </fieldset>
</template>

<style lang="scss" scoped>
@use '../assets/scss/variables' as *;

.filters {
    min-inline-size: 0;
    margin: 0 0 $spacing-lg;
    padding: $spacing-sm $spacing-md $spacing-md;
    border: 1px solid $color-border;
    border-radius: 8px;
    background: $color-white;

    &__legend {
        padding-inline: $spacing-xs;
        color: $color-primary;
        font-weight: 600;
    }

    &__grid {
        display: grid;
        grid-template-columns: 2fr 1fr 1fr;
        gap: $spacing-md;
    }

    &__field {
        display: grid;
        gap: $spacing-xs;
        min-width: 0;
        font-weight: 600;
    }

    &__field input,
    &__field select {
        width: 100%;
        min-width: 0;
        padding: $spacing-sm;
        border: 1px solid $color-border;
        border-radius: 5px;
        background: $color-white;
        color: $color-dark;
        font: inherit;
        font-weight: 400;
    }

    &__toggle {
        display: inline-flex;
        align-items: center;
        gap: $spacing-sm;
        margin-top: $spacing-md;
    }

    &__toggle input {
        accent-color: $color-primary;
    }

    @media (max-width: 700px) {
        &__grid {
            grid-template-columns: 1fr;
        }
    }
}
</style>
