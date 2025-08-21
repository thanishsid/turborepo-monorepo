export function getBaseUrl() {
  switch (import.meta.env.MODE) {
    case 'development':
      return `http://localhost:3000`
    case 'staging':
      return `https://staging.api.taskup.lk`
    case 'production':
      return `https://api.taskup.lk`
    default:
      return `http://localhost:3000`
  }
}
