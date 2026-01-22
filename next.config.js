/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  // Enable experimental features for better performance
  experimental: {
    optimizePackageImports: ['@react-three/fiber', '@react-three/drei', 'three', 'framer-motion', 'lucide-react'],
  },
  webpack: (config, { isServer }) => {
    // Fix for three.js and react-three-fiber
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
      }
    }
    
    // Transpile three.js and related packages
    config.module = {
      ...config.module,
      exprContextCritical: false,
    }
    
    // Optimize bundle size
    config.optimization = {
      ...config.optimization,
      usedExports: true,
    }
    
    return config
  },
}

module.exports = nextConfig

