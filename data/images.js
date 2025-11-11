// Sample image dataset (10 items). Using picsum.photos placeholders.
const images = [
  {
    id: '1',
    title: 'Mountain Lake',
    prompt: 'calm mountain lake at dawn',
    description: 'A serene mountain lake bordered by pine trees and mist.',
    url: 'https://picsum.photos/id/1018/1200/800',
    thumb: 'https://picsum.photos/id/1018/600/400',
    alt: 'Mountain lake with trees and mist'
  },
  {
    id: '2',
    title: 'City Skyline',
    prompt: 'city skyline at sunset',
    description: 'Golden hour over a modern skyline, reflective water in foreground.',
    url: 'https://picsum.photos/id/1011/1200/800',
    thumb: 'https://picsum.photos/id/1011/600/400',
    alt: 'City skyline with reflection'
  },
  {
    id: '3',
    title: 'Forest Path',
    prompt: 'winding forest path',
    description: 'Sunlight filters through tall trees over a quiet dirt path.',
    url: 'https://picsum.photos/id/1043/1200/800',
    thumb: 'https://picsum.photos/id/1043/600/400',
    alt: 'Sunlit forest path'
  },
  {
    id: '4',
    title: 'Desert Dunes',
    prompt: 'desert dunes and blue sky',
    description: 'Soft rippled sand dunes meeting a deep blue sky.',
    url: 'https://picsum.photos/id/1002/1200/800',
    thumb: 'https://picsum.photos/id/1002/600/400',
    alt: 'Desert sand dunes'
  },
  {
    id: '5',
    title: 'Cozy Coffee',
    prompt: 'cup of coffee on wooden table',
    description: 'A steaming cup of coffee placed on a rustic wooden table.',
    url: 'https://picsum.photos/id/1067/1200/800',
    thumb: 'https://picsum.photos/id/1067/600/400',
    alt: 'Cup of coffee on table'
  },
  {
    id: '6',
    title: 'Snowy Peaks',
    prompt: 'snowy mountain peaks',
    description: 'High altitude peaks with bright snow and crisp air.',
    url: 'https://picsum.photos/id/1022/1200/800',
    thumb: 'https://picsum.photos/id/1022/600/400',
    alt: 'Snow covered mountains'
  },
  {
    id: '7',
    title: 'Tropical Beach',
    prompt: 'tropical beach with palm trees',
    description: 'White sand and turquoise waters under swaying palms.',
    url: 'https://picsum.photos/id/1015/1200/800',
    thumb: 'https://picsum.photos/id/1015/600/400',
    alt: 'Tropical beach with palm trees'
  },
  {
    id: '8',
    title: 'Night Stars',
    prompt: 'clear night sky with stars',
    description: 'A field under a blanket of stars, perfect for stargazing.',
    url: 'https://picsum.photos/id/1071/1200/800',
    thumb: 'https://picsum.photos/id/1071/600/400',
    alt: 'Starry night sky'
  },
  {
    id: '9',
    title: 'Autumn Road',
    prompt: 'autumn leaves and country road',
    description: 'A red-yellow canopy of leaves above a quiet country lane.',
    url: 'https://picsum.photos/id/1041/1200/800',
    thumb: 'https://picsum.photos/id/1041/600/400',
    alt: 'Autumn road with leaves'
  },
  {
    id: '10',
    title: 'Minimal Workspace',
    prompt: 'clean minimalist desk setup',
    description: 'A tidy desk with laptop and minimal decor.',
    url: 'https://picsum.photos/id/1060/1200/800',
    thumb: 'https://picsum.photos/id/1060/600/400',
    alt: 'Minimal workspace with laptop'
  }
];
export default images;
