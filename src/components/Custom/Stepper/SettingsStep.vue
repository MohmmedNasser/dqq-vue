<template>
  <!-- step 3 -->
  <div class="my-15 max-w-[90%] mx-auto ">
    <form>
      <div class="flex flex-col gap-2 mb-5">
        <label for="shippingPriority" class="text-main">Shipping Priority</label>
        <select id="shippingPriority"
          class="border-2 border-[#24a259] focus-within:border-green-[#24a259] focus-within:ring-[#24a259] rounded-md p-2 h-[56px] bg-white ">
          <option value="">Select Priority</option>
          <option value="high" selected>High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>
      <div class="flex flex-col gap-2 ">
        <label for="shippingPriority" class="text-main">Notes</label>
        <textarea id="shippingPriority" placeholder="write any notes..."
          class="border-2 border-[#24a259] focus-within:border-green-[#24a259] focus-within:ring-[#24a259] rounded-md p-2 h-[56px] bg-white min-h-[167px]"></textarea>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">

</script>

<style scoped></style>
