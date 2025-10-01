<template>
  <div class="my-10">
    <h6 class="text-main font-semibold text-xl mb-5">
      Review Your Transfer Details
    </h6>
    <div class="flex items-center justify-between gap-4 flex-wrap flex-col md:flex-row">
      <div class="bg-main/8 p-4 rounded-lg w-full md:w-auto flex-1">
        <h6 class="text-main font-semibold mb-4">From Warehouse</h6>
        <div class="bg-white p-4 rounded-lg">
          Roxa
        </div>
      </div>
      <div class="px-5">
        <ArrowRightToLine class="text-main size-8" />
      </div>

      <div class="bg-main/8 p-4 rounded-lg w-full md:w-auto flex-1">
        <h6 class="text-main font-semibold mb-4">To Warehouse</h6>
        <div class="bg-white p-4 rounded-lg">
          Dqq Warehouse
        </div>
      </div>

    </div>
  </div>

</template>

<script setup lang="ts">
import { ArrowRightToLine } from 'lucide-vue-next';
</script>

<style scoped></style>
