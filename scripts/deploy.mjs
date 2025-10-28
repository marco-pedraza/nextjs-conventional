/**
 * Dummy deploy script. Replace with provider-specific logic:
 * - Vercel: `vercel --token $TOKEN --prod` (para prod) o sin `--prod` para preview
 * - AWS, Docker, etc.
 */
const env = process.argv[2] || 'sandbox';
console.log(`[deploy] Target environment: ${env}`);
switch (env) {
  case 'sandbox':
    console.log('Simulando deployment a Sandbox...');
    break;
  case 'prerelease':
    console.log('Simulando deployment a PreRelease...');
    break;
  case 'production':
    console.log('Simulando deployment a Producción...');
    break;
  default:
    console.error('Entorno no reconocido');
    process.exit(1);
}
