// Content for the /uses page. Edit freely.
export type UsesIcon =
  | 'cpu' | 'board' | 'gpu' | 'ram' | 'monitor' | 'keyboard' | 'mouse' | 'headphones' | 'phone'
  | 'code' | 'ai' | 'browser' | 'design' | 'box' | 'chat';

export interface UsesItem {
  name: string;
  note: string;
  icon: UsesIcon;
}

export interface UsesGroup {
  title: string;
  description: string;
  items: UsesItem[];
}

export const usesGroups: UsesGroup[] = [
  {
    title: 'Workstation',
    description: 'One desktop for coding, 3D work and gaming.',
    items: [
      { name: 'Intel Core i7-13700K', note: 'Processor', icon: 'cpu' },
      { name: 'MSI PRO Z790-P WIFI', note: 'Motherboard', icon: 'board' },
      { name: 'NVIDIA GeForce RTX 4060', note: 'Graphics', icon: 'gpu' },
      { name: '32 GB DDR5-5600', note: 'Memory', icon: 'ram' },
    ],
  },
  {
    title: 'Desk',
    description: 'Two screens and the gear around them.',
    items: [
      { name: 'Acer VG240Y M3', note: 'Monitor', icon: 'monitor' },
      { name: 'MSI MP223', note: 'Second monitor', icon: 'monitor' },
      { name: 'Ajazz AK680 V2', note: 'Keyboard', icon: 'keyboard' },
      { name: 'Razer Cobra', note: 'Mouse', icon: 'mouse' },
      { name: 'Cosmic Byte Olympus', note: 'Headphones', icon: 'headphones' },
      { name: 'Redmi Note 13', note: 'Phone', icon: 'phone' },
    ],
  },
  {
    title: 'Software',
    description: 'The apps open on my screen most days.',
    items: [
      { name: 'VS Code', note: 'Code editor', icon: 'code' },
      { name: 'Claude', note: 'AI assistant', icon: 'ai' },
      { name: 'Codex', note: 'AI coding agent', icon: 'ai' },
      { name: 'Brave', note: 'Browser', icon: 'browser' },
      { name: 'Figma', note: 'UI design', icon: 'design' },
      { name: 'Blender', note: '3D scenes', icon: 'box' },
      { name: 'Discord', note: 'Communities and chat', icon: 'chat' },
    ],
  },
];
