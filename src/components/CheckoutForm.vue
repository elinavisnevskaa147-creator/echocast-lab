<script setup>
import { computed, onMounted, reactive, ref } from "vue";
import { useRouter } from "vue-router";
import { createSubscription } from "../api.js";

const router = useRouter();
const defaults = () => ({ name: "", email: "", startDate: "", frequency: "daily",
    categories: [], digestSize: 5, comment: "", agreed: false });
const form = reactive(defaults());
const submitted = ref(false);
const sending = ref(false);
const feedback = ref("");
const successMessage = "Подписка на дайджест сохранена.";
const statusKey = "echocast.subscription-confirmed";

onMounted(() => {
    try {
        if (sessionStorage.getItem(statusKey) === "true") feedback.value = successMessage;
    } catch {
        // Confirmation is still available until the page is closed.
    }
});
const errors = computed(() => {
    const messages = [];
    if (form.name.length < 2 || form.name.length > 50) messages.push("Введите имя от 2 до 50 символов.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) messages.push("Введите корректный email.");
    if (!form.startDate || form.startDate < "2024-01-01") messages.push("Выберите дату начала не ранее 01.01.2024.");
    if (!Number.isInteger(form.digestSize) || form.digestSize < 1 || form.digestSize > 20) messages.push("Укажите от 1 до 20 эпизодов.");
    if (!form.agreed) messages.push("Подтвердите согласие на обработку данных.");
    return messages;
});

async function submit() {
    if (sending.value) return;
    submitted.value = true;
    feedback.value = "";
    try {
        sessionStorage.removeItem(statusKey);
    } catch {
        // Storage is optional for submitting the form.
    }
    if (errors.value.length) return;

    sending.value = true;
    feedback.value = "Отправка подписки…";
    try {
        await createSubscription({ ...form, email: form.email.toLowerCase(), status: "subscribed" });
        Object.assign(form, defaults());
        submitted.value = false;
        feedback.value = successMessage;
        try {
            sessionStorage.setItem(statusKey, "true");
        } catch {
            // Keep showing the confirmation on the current page.
        }
        await router.push({ name: "home", query: { subscription: "success" } });
    } catch {
        feedback.value = "Не удалось сохранить подписку. Проверьте соединение и повторите попытку.";
    } finally {
        sending.value = false;
    }
}
</script>

<template>
        <form id="subscription-form" novalidate @submit.prevent="submit" class="form">
            <section class="form__section">
                <h3 class="form__section-title">Контактные данные</h3>

                <div class="form__group">
                    <label for="subscriber-name" class="form__label">Ваше имя:</label>
                    <input type="text" id="subscriber-name" name="subscriber_name" v-model.trim="form.name" class="form__input" required minlength="2" maxlength="50" placeholder="Анна">
                </div>

                <div class="form__group">
                    <label for="email" class="form__label">Email для получения дайджеста:</label>
                    <input type="email" id="email" name="email" v-model.trim="form.email" class="form__input" required placeholder="you@example.com">
                </div>

                <div class="form__group">
                    <label for="start-date" class="form__label">С какой даты начать подписку:</label>
                    <input type="date" id="start-date" name="start_date" v-model="form.startDate" class="form__input" required min="2024-01-01">
                </div>
            </section>

            <section class="form__section">
                <h3 class="form__section-title">Частота получения дайджеста</h3>

                <div class="form__group">
                    <label class="form__label form__label_inline">
                        <input type="radio" id="freq-daily" name="frequency" v-model="form.frequency" value="daily">
                        Ежедневно
                    </label>
                </div>

                <div class="form__group">
                    <label class="form__label form__label_inline">
                        <input type="radio" id="freq-weekly" name="frequency" v-model="form.frequency" value="weekly">
                        Раз в неделю
                    </label>
                </div>
            </section>

            <section class="form__section">
                <h3 class="form__section-title">Категории интересов</h3>
                <p class="form__desc">Отметьте все, что вам интересно:</p>

                <div class="form__group">
                    <label class="form__label form__label_inline">
                        <input type="checkbox" name="categories" v-model="form.categories" value="admission">
                        Поступление и учёба
                    </label>
                </div>
                <div class="form__group">
                    <label class="form__label form__label_inline">
                        <input type="checkbox" name="categories" v-model="form.categories" value="cats">
                        Котики и питомцы
                    </label>
                </div>
                <div class="form__group">
                    <label class="form__label form__label_inline">
                        <input type="checkbox" name="categories" v-model="form.categories" value="sky">
                        Рассветы и закаты
                    </label>
                </div>
                <div class="form__group">
                    <label class="form__label form__label_inline">
                        <input type="checkbox" name="categories" v-model="form.categories" value="groceries">
                        Закупки в магазине
                    </label>
                </div>
                <div class="form__group">
                    <label class="form__label form__label_inline">
                        <input type="checkbox" name="categories" v-model="form.categories" value="pyro">
                        Разбор творчества Пирокинезиса
                    </label>
                </div>
                <div class="form__group">
                    <label class="form__label form__label_inline">
                        <input type="checkbox" name="categories" v-model="form.categories" value="tiktok">
                        TikTok и алгоритмы
                    </label>
                </div>
            </section>

            <section class="form__section">
                <h3 class="form__section-title">Дополнительно</h3>

                <div class="form__group">
                    <label for="digest-size" class="form__label">Максимум эпизодов в дайджесте:</label>
                    <input type="number" id="digest-size" name="digest_size" v-model.number="form.digestSize" class="form__input" min="1" max="20" required>
                </div>

                <div class="form__group">
                    <label for="comment" class="form__label">Комментарий:</label>
                    <textarea id="comment" name="comment" v-model.trim="form.comment" class="form__input" rows="4" maxlength="500" placeholder="Например: хочу больше эпизодов про котиков"></textarea>
                </div>

                <div class="form__group">
                    <label class="form__label form__label_inline">
                        <input type="checkbox" name="agreement" v-model="form.agreed" required>
                        Я согласен с обработкой персональных данных
                    </label>
                </div>
            </section>

            <ul v-if="submitted && errors.length" role="alert">
                <li v-for="error in errors" :key="error">{{ error }}</li>
            </ul>
            <button type="submit" :disabled="sending" class="form__submit">Оформить подписку</button>
            <p id="subscription-feedback" role="status" :class="{ 'subscription-success': feedback === successMessage }">{{ feedback }}</p>
        </form>
</template>

<style lang="scss" scoped>
@use '../assets/scss/variables' as *;

.subscription-success {
    margin-top: $spacing-md;
    padding: $spacing-sm $spacing-md;
    background: $color-bg;
    border-left: 4px solid $color-primary;
    font-weight: 600;
}
</style>
