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
        target="_blank" rel="noopener noreferrer" :aria-label="network.name"
        class="h-6 flex items-center fill-light-grey hover:fill-white [&>svg]:size-4"
        v-html="network.icon" />
    </div>
  </footer>
</template>

<script setup lang="ts">
  import { sites } from '../config/sites'

  import githubIcon from '../assets/icons/github.svg?raw'
  import linkedinIcon from '../assets/icons/linkedin.svg?raw'
  import blueskyIcon from '../assets/icons/bluesky.svg?raw'
  import xIcon from '../assets/icons/x.svg?raw'

  const { siteHostname } = useRuntimeConfig().public
  const { locale: currentLocale, setLocale } = useI18n()

  const socialNetworks = [
    {
      name: "GitHub",
      icon: githubIcon,
      url: "https://github.com/edisonlsm/"
    },
    {
      name: "LinkedIn",
      icon: linkedinIcon,
      url: "https://www.linkedin.com/in/edisonsantiago/"
    },
    {
      name: "Bluesky",
      icon: blueskyIcon,
      url: "https://bsky.app/profile/edison.santiago.dev"
    },
    {
      name: "X",
      icon: xIcon,
      url: "https://x.com/edisonlsm"
    },
  ]
</script>
