<script setup lang="ts"></script>

<template>
  <div class="min-h-screen bg-[#0f0f0f] font-sans text-neutral-200">
    <nav
      class="sticky top-0 z-50 flex items-center justify-between border-b border-neutral-800 bg-neutral-900 px-8 py-4"
    >
      <NuxtLink to="/" class="text-xl font-bold tracking-tight text-emerald-400">MyApp</NuxtLink>
      <ul class="flex list-none gap-8">
        <li>
          <NuxtLink
            to="/"
            exact-active-class="!text-emerald-400"
            class="text-sm text-neutral-400 transition-colors hover:text-neutral-100"
          >
            Home
          </NuxtLink>
        </li>
      </ul>
    </nav>

    <main class="mx-auto max-w-5xl px-6 py-10">
      <NuxtPage />
    </main>
  </div>
</template>
