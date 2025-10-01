<script lang="ts">
export const description
  = "A sidebar that collapses to icons."
export const iframeHeight = "800px"
export const containerClass = "w-full h-full"
</script>

<script setup lang="ts">
import AppSidebar from "@/components/AppSidebar.vue"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { Bell, Globe, Search } from "lucide-vue-next"
</script>

<template>
  <SidebarProvider>
    <AppSidebar />
    <SidebarInset>
      <header
        class="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12">
        <div class="flex items-center gap-2 px-4">
          <SidebarTrigger class="-ml-1" />
        </div>
        <div class="bg-white px-5 py-2 mt-3 rounded-lg w-full me-5 flex justify-between items-center">
          <div class="flex items-center gap-2 max-w-[400px] px-4">
            <Search class="text-main" />
            <input type="text" placeholder="Search" class="border-none outline-none w-full">
          </div>
          <div class="flex gap-4 items-center">
            <Bell class="text-main" />
            <Globe class="text-main" />
            <img src="/avatar.svg" class="w-10 h-10 rounded-xl" />
          </div>
        </div>
      </header>
      <div class="flex flex-1 flex-col gap-4 p-4 pt-0">
        <slot />
      </div>
    </SidebarInset>
  </SidebarProvider>
</template>
