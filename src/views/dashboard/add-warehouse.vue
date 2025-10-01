<template>
  <div>
    <PageHeading title="New Warehouse Transfer" />
  </div>
  <MyCard>

    <StepRow :currentStep="currentStep" :steps="steps" />

    <!-- step content -->
    <div>

      <ShippingCompany v-if="currentStep === 1" />

      <!-- step 2 -->
      <WarehousesProducts v-if="currentStep === 2" />

      <Settings v-if="currentStep === 3" />

      <!-- step 4 -->
      <Review v-if="currentStep === 4" />

    </div>

    <StepBtns :currentStep="currentStep" :lastStep="steps.length" @nextStep="nextStep" @prevStep="prevStep" />
  </MyCard>
</template>

<script setup lang="ts">
import MyCard from '@/components/Custom/MyCard.vue';
import PageHeading from '@/components/Custom/PageHeading.vue';
import StepBtns from '@/components/Custom/Stepper/StepBtns.vue';
import StepRow from '@/components/Custom/Stepper/StepRow.vue';
import WarehousesProducts from '@/components/Custom/Stepper/WarehousesProducts.vue';
import Review from '@/components/Custom/Stepper/ReviewStep.vue';
import Settings from '@/components/Custom/Stepper/SettingsStep.vue';
import { ref } from 'vue';
import ShippingCompany from '@/components/Custom/Stepper/ShippingCompany.vue';

const currentStep = ref(1);

const steps = ref([
  { id: 1, title: 'Shipping Company', name: 'shippingCompany' },
  { id: 2, title: 'Warehouses & Products', name: 'warehousesProducts' },
  { id: 3, title: 'Settings', name: 'settings' },
  { id: 4, title: 'Review', name: 'review' },
]);

const nextStep = () => {
  if (currentStep.value != steps.value.length) {
    currentStep.value++;
  }
}

const prevStep = () => {
  currentStep.value--;
}
</script>

<style scoped></style>
