<template>
  <!-- product card -->
  <div class="flex items-start flex-col sm:flex-row gap-4 bg-white shadow-sm py-4 px-3 md:px-8 rounded-md">
    <div class="shrink-0 w-[63px] h-[63px] rounded-sm overflow-hidden mx-auto sm:mx-0">
      <img src="/product-img.png" alt="" loading="lazy" class="w-full h-full object-cover" />
    </div>
    <div class="flex flex-col text-center sm:text-start w-full sm:w-auto flex-1">
      <div class="mb-5">
        <h6 class="mb-2">ليزر روكسا الذكي بعدسة للجسم + عدسة للوجه</h6>
        <p>SKU: 333322222222</p>
      </div>
      <div class="flex items-center gap-4 justify-between flex-wrap">
        <span class="text-main bg-main/10 px-5 py-2 rounded-full">
          Stock : 100
        </span>
        <button
          class="border border-main bg-white cursor-pointer px-5 py-2 rounded-full flex items-center gap-2 text-main">
          <span>
            Add
          </span>
          <Plus class="w-4" />
        </button>
      </div>
    </div>

  </div>

</template>

<script setup lang="ts">
import { Plus } from 'lucide-vue-next';

</script>

<style scoped></style>
