<template>
  <div class="flex items-center justify-center flex-wrap gap-4 mb-10">
    <button v-if="currentStep == 1"
      class="bg-green-100/80 hover:bg-green-200/90 transition-bg duration-300 text-main px-8 py-3 min-w-[182px] h-[64px] rounded-md cursor-pointer font-semibold">
      <span>Cancel</span>
    </button>

    <button v-if="currentStep !== 1"
      class="bg-green-100/80 hover:bg-green-200/90 transition-bg duration-300 text-main px-8 py-3 min-w-[182px] h-[64px] rounded-md cursor-pointer font-semibold flex items-center justify-center gap-2"
      @click="emit('prevStep')">

      <MoveLeft class="w-4" />
      <span>
        Back
      </span>
    </button>

    <button v-if="currentStep !== lastStep"
      class="bg-main hover:bg-main/90 transition-bg duration-300 text-white px-8 py-3 min-w-[278px] h-[64px] rounded-md cursor-pointer flex items-center justify-center gap-2 font-semibold"
      @click="emit('nextStep')">
      <span>Next</span>
      <MoveRight class="w-4" />
    </button>

    <button v-if="currentStep === lastStep" @click="emit('nextStep')"
      class="bg-main hover:bg-main/90 transition-bg duration-300 text-white px-8 py-3 min-w-[278px] h-[64px] rounded-md cursor-pointer flex items-center justify-center gap-2 font-semibold">
      <span>Submit</span>
    </button>
  </div>

</template>

<script setup lang="ts">
import { MoveLeft, MoveRight } from 'lucide-vue-next';
defineProps<{
  currentStep: number,
  lastStep: number
}>();

const emit = defineEmits<{
  (e: 'nextStep'): void
  (e: 'prevStep'): void
}>()


</script>

<style scoped></style>
