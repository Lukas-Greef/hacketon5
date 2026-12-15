import path from 'path'
import { fileURLToPath } from 'url'
import { withPayload } from '@payloadcms/next/withPayload'
const dirname = path.dirname(fileURLToPath(import.meta.url))
const nextConfig = {
  turbopack: { root: dirname },
  outputFileTracingRoot: dirname,
  agentRules: false,
  experimental: { agentUpgrade: false },
}
export default withPayload(nextConfig, { devBundleServerPackages: false })
