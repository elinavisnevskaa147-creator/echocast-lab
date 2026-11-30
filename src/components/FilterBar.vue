<script setup>
defineProps({ categories: { type: Array, required: true } });
const query = defineModel("query", { type: String, required: true });
const category = defineModel("category", { type: String, required: true });
const sort = defineModel("sort", { type: String, required: true });
const onlyNew = defineModel("onlyNew", { type: Boolean, required: true });
</script>

<template>
    <fieldset class="form__section">
        <legend>Фильтры каталога</legend>
        <label class="form__label">Название шоу или тема выпуска
            <input v-model.trim="query" type="search" class="form__input">
        </label>
        <label for="catalog-category" class="form__label">Категория</label>
            <select id="catalog-category" v-model="category" class="form__input">
                <option value="">Все категории</option>
                <option v-for="item in categories" :key="item">{{ item }}</option>
            </select>
        <label for="catalog-sort" class="form__label">Сортировка</label>
            <select id="catalog-sort" v-model="sort" class="form__input">
                <option value="">По умолчанию</option>
                <option value="listensCount">По прослушиваниям (сначала больше)</option>
                <option value="durationMinutes">По длительности (сначала короче)</option>
            </select>
        <label><input v-model="onlyNew" type="checkbox"> Только новые выпуски</label>
    </fieldset>
</template>
