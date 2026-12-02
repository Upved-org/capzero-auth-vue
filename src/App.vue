<script setup>
import { ref, onMounted } from "vue";
import { customer } from "./customer.js";
const state = ref({ loading: true });
async function load() {
  try {
    state.value = { subject: await customer() };
  } catch (error) {
    state.value = { error: error.message };
  }
}
onMounted(load);
</script>
<template>
  <main>
    <h1>Customer account</h1>
    <p v-if="state.loading">Checking session…</p>
    <p v-else-if="state.error" role="alert">{{ state.error }}</p>
    <template v-else-if="state.subject"
      ><p>
        Signed in as <code>{{ state.subject }}</code>
      </p>
      <button @click="load">Call the protected API</button>
      <form action="/refresh" method="post">
        <button>Refresh session</button>
      </form>
      <form action="/logout" method="post">
        <button>Sign out</button>
      </form></template
    >
    <form v-else action="/login" method="post"><button>Sign in</button></form>
  </main>
</template>
