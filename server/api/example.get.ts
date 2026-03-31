export default defineEventHandler(async () => {
  // Call an external API
  // const data = await $fetch('https://api.example.com/data')
  return { message: 'Hello from server' }
})
