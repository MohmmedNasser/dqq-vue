<template>
  <!-- product card -->
  <div class="flex items-start flex-col sm:flex-row gap-4 bg-white shadow-sm py-4 px-3 md:px-8 rounded-md">
    <div class="shrink-0 w-[63px] h-[63px] rounded-sm overflow-hidden mx-auto sm:mx-0">
      <img src="/product-img.png" alt="" loading="lazy" class="w-full h-full object-cover" />
    </div>
    <div class="flex flex-col text-center sm:text-start w-full sm:w-auto flex-1">
      <div class="mb-5">
        <h6 class="mb-2">ليزر روكسا الذكي بعدسة للجسم + عدسة للوجه</h6>
        <p class="text-gray-500">SKU: 333322222222</p>
      </div>
      <div class="flex items-center gap-4 justify-between flex-wrap">
        <span class="text-main bg-main/10 px-5 py-2 rounded-full">
          Stock : 100
        </span>
        <button
          class="border border-main bg-white cursor-pointer px-5 py-2 rounded-full flex items-center gap-2 text-main"
          @click="isRemoveButtonVisible = !isRemoveButtonVisible" v-if="!isRemoveButtonVisible">
          <span>
            Add
          </span>
          <Plus class="w-4" />
        </button>
      </div>
      <div class="flex items-center gap-4 justify-between flex-wrap mt-8" v-if="isRemoveButtonVisible">
        <span class="text-gray-500">
          Quantity
        </span>
        <div class="flex flex-wrap items-center gap-3">
          <div class="flex items-center gap-2">
            <button
              class="bg-main/10 hover:bg-main/20 cursor-pointer w-[35px] h-[35px] rounded-full flex items-center justify-center gap-2 text-main"
              @click="decressQuantity">
              <Minus class="size-4" />
            </button>
            <span
              class="border border-main bg-white pointer-none: w-[57px] h-[34px] rounded-md flex items-center justify-center gap-2 text-main">{{
                quantity }}</span>
            <button
              class="bg-main/10 hover:bg-main/20 cursor-pointer w-[35px] h-[35px] rounded-full flex items-center justify-center gap-2 text-main"
              @click="incressQuantity">
              <Plus class="size-4" />
            </button>
          </div>
          <div @click="isRemoveButtonVisible = !isRemoveButtonVisible">
            <button
              class="bg-red-100 hover:bg-red-200 cursor-pointer px-5 py-2 rounded-full flex items-center gap-2 text-main">
              <span class="text-red-600">
                Remove
              </span>
              <Trash class="w-4 text-red-600" />
            </button>
          </div>
        </div>
      </div>
    </div>

  </div>

</template>

<script setup lang="ts">
import { Minus, Plus, Trash } from 'lucide-vue-next';
import { ref } from 'vue';

const isRemoveButtonVisible = ref(false);
const quantity = ref(1)

const incressQuantity = () => {
  if (quantity.value < 100) {
    quantity.value++
  }
}

const decressQuantity = () => {
  if (quantity.value > 1) {
    quantity.value--
  }
}

</script>

<style scoped></style>
