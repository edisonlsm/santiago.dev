<template>
  <footer class="flex-none bg-dark-grey text-light-grey font-bold p-2 flex justify-between">
    <div>
      <div v-for="(locale, index) in sites" :key="locale.code" class="inline-block">
        <!-- Display a pipe between the locales -->
        <span v-if="index > 0" class="px-1">|</span>

        <!-- The selected locale is not clickable -->
        <span v-if="locale.code === currentLocale" class="font-bold underline">
          {{ locale.code }}
        </span>
        <a v-else-if="siteHostname" :href="`https://${locale.hostname}/`"
          :hreflang="locale.language" class="hover:underline">
          {{ locale.code }}
        </a>
        <button v-else type="button" class="hover:underline" @click="setLocale(locale.code)">
          {{ locale.code }}
        </button>
      </div>
    </div>
    <div class="flex space-x-2">
      <a v-for="network in socialNetworks" :href="network.url" :key="network.name"
        target="_blank" rel="noopener noreferrer" 
        class="h-6 flex items-center">
          <component class="h-4 w-4 inline-block fill-light-grey hover:fill-white" 
          :is="getSocialNetworkIcon(network.iconName)" />
      </a>
    </div>
  </footer>
</template>

<script setup lang="ts">
  import { sites } from '../config/sites'

  const { siteHostname } = useRuntimeConfig().public
  const { locale: currentLocale, setLocale } = useI18n()

  const socialNetworks = ref([
    {
      "name": "GitHub",
      "iconName": "github",
      "url": "https://github.com/edisonlsm/"
    },
    {
      "name": "LinkedIn",
      "iconName": "linkedin",
      "url": "https://www.linkedin.com/in/edisonsantiago/"
    },
    {
      "name": "Bluesky",
      "iconName": "bluesky",
      "url": "https://bsky.app/profile/edison.santiago.dev"
    },
    {
      "name": "X",
      "iconName": "x",
      "url": "https://x.com/edisonlsm"
    },
  ])

  const getSocialNetworkIcon = (name: string) => defineAsyncComponent(() => import(`../assets/icons/${name}.svg?component`))

</script>