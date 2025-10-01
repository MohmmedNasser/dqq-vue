<template>
  <div class="px-8 py-10 bg-main/4 rounded-2xl mt-10">
    <h6 class="text-main font-semibold text-xl mb-5">
      Select Warehouse & Products :
    </h6>
    <form>
      <div class="flex items-center flex-wrap gap-x-25 gap-y-5 justify-between">
        <div class="flex-1 flex flex-col gap-2">
          <label for="form" class="text-main">From Warehouse:</label>
          <select id="form"
            class="border-2 border-[#24a259] focus-within:border-green-[#24a259] focus-within:ring-[#24a259] rounded-md p-2 h-[56px] bg-white ">
            <option value="">Select Warehouse</option>
            <option value="roxa" selected>Roxa</option>
          </select>
        </div>

        <div class="flex-1 flex flex-col gap-2">
          <label for="form" class="text-main">To Warehouse::</label>
          <select id="form"
            class="border-2 border-[#24a259] focus-within:border-green-[#24a259] focus-within:ring-[#24a259] rounded-md p-2 h-[56px] bg-white ">
            <option value="">Select Warehouse</option>
            <option value="roxa" selected>Dqq Warehouse</option>
          </select>
        </div>

      </div>
    </form>

    <div class="bg-white px-5 py-8 rounded-2xl mt-10">
      <div class="flex items-center flex-wrap gap-5 justify-between mb-8">
        <h6 class="text-main font-semibold text-xl mb-5">
          Select Products
        </h6>
        <div class="flex items-center gap-2 min-w-[282px] px-4 py-3 rounded-md bg-main/8">
          <Search class="text-main" />
          <input type="text" placeholder="Search" class="border-none outline-none w-full placeholder:text-main/95">
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">

        <ProductCard v-for="(_, index) in 6" :key="index" />

      </div>

    </div>
  </div>

</template>

<script setup lang="ts">
import { Search } from 'lucide-vue-next';
import ProductCard from '../ProductCard.vue';

</script>

<style scoped></style>
