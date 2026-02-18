/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {protocol: 'https', hostname: 'webcademy.ru'}      // add images from WEB
    ]
  }

  /* config options here */
};

export default nextConfig;
