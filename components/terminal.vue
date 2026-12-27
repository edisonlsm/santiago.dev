<template>
  <ul class="max-w-prose" @click="focusTerminalInput()">
    <li v-for="text in defaultTexts">
      <i18n-t :keypath="text" tag="p" scope="global">
        <template #age>{{ typeof age === 'number' ? $t('agePhrase', { age }) : '' }}</template>
        <template v-if="text === 'currentWork'" v-slot:stapp>
          <a class="underline cursor-pointer hover:text-white" href="https://stapp.studio" target="_blank" rel="noopener noreferrer">Stapp Studio</a>
        </template>
      </i18n-t>
      <br />
    </li>
    <li>{{ $t('typeACommand')}}</li>
    <li>{{ $t('commandList', { command: helpCommand.code }) }}</li>
    <li v-for="line in terminalLines">
      <MDC :value="line" />
    </li>
    <li>{{ `user@${hostname}` }} > {{ currentInputData }}<span class="blink">█</span></li>
  </ul>
  <input id="terminalInput" v-model="currentInputData" class="bg-white opacity-0" @keypress.enter="enterPressed">
</template>

<script setup lang="ts">
import { parseMarkdown } from '@nuxtjs/mdc/runtime'

const i18n = useI18n()
const documents = useDocuments()
const { age, siteHostname } = useRuntimeConfig().public
const hostname = siteHostname || useRequestURL().hostname

onMounted(() => {
  focusTerminalInput();
})

const defaultTexts = computed(() => [
  'hello', 'whoAmI', 'whatIDo', 'currentWork'
])

const helpCommand = { code: 'help', run: generateHelp }
const builtInCommands = [
  helpCommand,
  {
    code: 'exit',
    run: () => navigateTo('https://www.youtube.com/watch?v=oHg5SJYRHA0', { external: true })
  }
]

const currentInputData = ref('')

function focusTerminalInput() {
  document.getElementById('terminalInput')?.focus();
}

async function enterPressed() {
  const rawCommand = currentInputData.value;
  currentInputData.value = '';
  terminalLines.value.push('\\> ' + rawCommand);

  if (rawCommand == '') return

  const command = builtInCommands.find(({ code }) => code === rawCommand)
  if (command) {
    await command.run()
    return
  }

  const markdown = documents.value.get(rawCommand)
  terminalLines.value.push(markdown ?? `${hostname}: ${i18n.t('commandNotFound')}: ${rawCommand}`)
}

async function generateHelp() {
  const helpData = await Promise.all(
    Array.from(documents.value, async ([code, markdown]) => {
      const { data } = await parseMarkdown(markdown)
      return { code, info: data.description ?? '' }
    })
  )

  for (const { code } of builtInCommands) {
    helpData.push({ code, info: i18n.t(`commands.${code}`) })
  }

  helpData.sort((a, b) => a.code.localeCompare(b.code))

  var outputStr = i18n.t('availableCommands') + ':<br />'

  for (var data of helpData) {
    outputStr = outputStr + `<br />- ***${data.code.toLowerCase()}***: ${data.info}<br />`
  }

  terminalLines.value.push(outputStr)
}

const terminalLines = ref<string[]>([])

</script>

<style>
  .line-80ch {
    max-width: 80ch;
  }

  .blink {
    -webkit-animation: blink-animation 1s step-end infinite;
    animation: blink-animation 1s step-end infinite;
  }
  @keyframes blink-animation {
    0% { opacity: 1.0; }
    50% { opacity: 0.0; }
    100% { opacity: 1.0; }
  }
  @-webkit-keyframes blink-animation {
    0% { opacity: 1.0; }
    50% { opacity: 0.0; }
    100% { opacity: 1.0; }
  }
</style>