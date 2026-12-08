import type { AvatarCharacter } from '@bible-strong/avatar-core'

export interface StudioAvatarConfig {
  id: string
  name: string
  role: string
  tagline: string
  englishTagline: string
  image: string
  englishImage: string
  defaultState: string
  defaultFace: string
  character: AvatarCharacter
}

export const leftStudioAvatars: StudioAvatarConfig[] = [
  {
    id: 'pizza-bhai',
    name: 'Pizza Bhai',
    role: 'Website Expert',
    tagline: 'Bhai, pehle Digital Dukaan toh khol!',
    englishTagline: "Let's Build Your Digital Success!",
    image: '/studio/pizza-bhai.jpg',
    englishImage: '/studio/en/pizza-bhai.jpg',
    defaultState: 'happy',
    defaultFace: 'happy',
    character: {
      name: 'Pizza Bhai',
      body: {
        primary: {
          type: 'cube',
          width: 165,
          height: 155,
          depth: 120,
          roundness: 0.72,
        },
        nodes: [
          {
            color: '#ffffff',
            surface: {
              type: 'cylinder',
              width: 96,
              height: 54,
              depth: 86,
              roundness: 0.9,
            },
            position: [0, -88, 0],
            rotation: [0, 0, 0],
          },
          {
            color: '#d9381e',
            surface: {
              type: 'sphere',
              width: 34,
              height: 34,
              depth: 22,
              roundness: 1,
            },
            position: [-46, -34, 48],
            rotation: [0, 0, 0],
          },
        ],
      },
      colors: {
        body: '#ff8f70',
        eyes: '#1b193e',
      },
      face: {
        eyes: { width: 1, height: 1, gap: 1, shiftY: -0.04 },
        mouth: {
          enabled: true,
          shape: 'curve',
          curve: 55,
          width: 24,
          height: 8,
          x: 0,
          y: 34,
          angle: 0,
        },
        perspective: 1.5,
      },
    },
  },
  {
    id: 'burger-boss',
    name: 'Burger Boss',
    role: 'SEO & Google Expert',
    tagline: 'Google par dikhoge, tabhi toh miloge!',
    englishTagline: 'Google Likes Those Who Delight Their Visitors!',
    image: '/studio/burger-boss.jpg',
    englishImage: '/studio/en/burger-boss.jpg',
    defaultState: 'curious',
    defaultFace: 'inspecting',
    character: {
      name: 'Burger Boss',
      body: {
        primary: {
          type: 'sphere',
          width: 176,
          height: 146,
          depth: 140,
          roundness: 0.92,
        },
        nodes: [
          {
            color: '#8c5425',
            surface: {
              type: 'cylinder',
              width: 124,
              height: 44,
              depth: 112,
              roundness: 0.85,
            },
            position: [0, -76, 0],
            rotation: [0, 0, 0],
          },
          {
            color: '#46c48a',
            surface: {
              type: 'cube',
              width: 162,
              height: 18,
              depth: 132,
              roundness: 0.9,
            },
            position: [0, 44, 0],
            rotation: [0, 0, 0],
          },
        ],
      },
      colors: {
        body: '#6be5a4',
        eyes: '#1b193e',
      },
      face: {
        eyes: { width: 1.05, height: 1, gap: 1, shiftY: -0.06 },
        mouth: {
          enabled: true,
          shape: 'curve',
          curve: 40,
          width: 22,
          height: 6,
          x: 0,
          y: 32,
          angle: 0,
        },
        perspective: 1.5,
      },
    },
  },
  {
    id: 'chai-chacha',
    name: 'Chai Chacha',
    role: 'Branding Guru',
    tagline: 'Naam kamana hai toh Pehchan banani padegi!',
    englishTagline: 'Build Your Personal Brand (Like a Pro!)',
    image: '/studio/chai-chacha.jpg',
    englishImage: '/studio/en/chai-chacha.jpg',
    defaultState: 'idle',
    defaultFace: 'calm',
    character: {
      name: 'Chai Chacha',
      body: {
        primary: {
          type: 'cylinder',
          width: 152,
          height: 164,
          depth: 136,
          roundness: 0.55,
        },
        nodes: [
          {
            color: '#f7ead4',
            surface: {
              type: 'sphere',
              width: 120,
              height: 48,
              depth: 108,
              roundness: 1,
            },
            position: [0, -78, 0],
            rotation: [0, 0, 0],
          },
          {
            color: '#1b7a46',
            surface: {
              type: 'cylinder',
              width: 34,
              height: 62,
              depth: 28,
              roundness: 1,
            },
            position: [84, 8, 0],
            rotation: [0, 0, 0],
          },
        ],
      },
      colors: {
        body: '#ffc46b',
        eyes: '#1b193e',
      },
      face: {
        eyes: { width: 1, height: 0.95, gap: 1, shiftY: -0.02 },
        mouth: {
          enabled: true,
          shape: 'curve',
          curve: 45,
          width: 20,
          height: 6,
          x: 0,
          y: 34,
          angle: 0,
        },
        perspective: 1.4,
      },
    },
  },
  {
    id: 'cola-queen',
    name: 'Cola Queen',
    role: 'Social Media Star',
    tagline: 'Acha kaam kar rahe ho? Ab Social Media par dikhao!',
    englishTagline: "Which Platform to Use? Let's Use Social Media for Success!",
    image: '/studio/cola-queen.jpg',
    englishImage: '/studio/en/cola-queen.jpg',
    defaultState: 'excited',
    defaultFace: 'wink',
    character: {
      name: 'Cola Queen',
      body: {
        primary: {
          type: 'cylinder',
          width: 146,
          height: 168,
          depth: 128,
          roundness: 0.72,
        },
        nodes: [
          {
            color: '#ff6ba8',
            surface: {
              type: 'sphere',
              width: 48,
              height: 58,
              depth: 42,
              roundness: 1,
            },
            position: [-80, -10, 0],
            rotation: [0, 0, 0],
          },
          {
            color: '#ff6ba8',
            surface: {
              type: 'sphere',
              width: 48,
              height: 58,
              depth: 42,
              roundness: 1,
            },
            position: [80, -10, 0],
            rotation: [0, 0, 0],
          },
          {
            color: '#f5f5f7',
            surface: {
              type: 'cylinder',
              width: 66,
              height: 36,
              depth: 66,
              roundness: 0.8,
            },
            position: [0, -90, 0],
            rotation: [0, 0, 0],
          },
        ],
      },
      colors: {
        body: '#ff7eb6',
        eyes: '#1b193e',
      },
      face: {
        eyes: { width: 1.05, height: 1.05, gap: 1, shiftY: -0.04 },
        mouth: {
          enabled: true,
          shape: 'curve',
          curve: 60,
          width: 24,
          height: 8,
          x: 0,
          y: 34,
          angle: 0,
        },
        perspective: 1.5,
      },
    },
  },
]

export const rightStudioAvatars: StudioAvatarConfig[] = [
  {
    id: 'coffee-ceo',
    name: 'Coffee CEO',
    role: 'AI & Automation Expert',
    tagline: 'Smart bano — AI aur Automation ko kaam karne do!',
    englishTagline: 'Smart way, build more, work less! With AI & Automation you can do more!',
    image: '/studio/coffee-ceo.jpg',
    englishImage: '/studio/en/coffee-ceo.jpg',
    defaultState: 'working',
    defaultFace: 'Star',
    character: {
      name: 'Coffee CEO',
      body: {
        primary: {
          type: 'cylinder',
          width: 156,
          height: 158,
          depth: 138,
          roundness: 0.65,
        },
        nodes: [
          {
            color: '#f3e5cf',
            surface: {
              type: 'sphere',
              width: 128,
              height: 46,
              depth: 112,
              roundness: 1,
            },
            position: [0, -76, 0],
            rotation: [0, 0, 0],
          },
          {
            color: '#6fd8ff',
            surface: {
              type: 'cylinder',
              width: 36,
              height: 64,
              depth: 28,
              roundness: 1,
            },
            position: [-86, 8, 0],
            rotation: [0, 0, 0],
          },
        ],
      },
      colors: {
        body: '#6fd8ff',
        eyes: '#1b193e',
      },
      face: {
        eyes: { width: 1, height: 1, gap: 1, shiftY: -0.03 },
        mouth: {
          enabled: true,
          shape: 'curve',
          curve: 45,
          width: 20,
          height: 6,
          x: 0,
          y: 34,
          angle: 0,
        },
        perspective: 1.4,
      },
    },
  },
  {
    id: 'shopping-seth',
    name: 'Shopping Seth',
    role: 'E-commerce King',
    tagline: 'Dukaan chhoti ho sakti hai, Market nahi!',
    englishTagline: "Let's grow your business in the Market!",
    image: '/studio/shopping-seth.jpg',
    englishImage: '/studio/en/shopping-seth.jpg',
    defaultState: 'happy',
    defaultFace: 'happy',
    character: {
      name: 'Shopping Seth',
      body: {
        primary: {
          type: 'cube',
          width: 162,
          height: 162,
          depth: 124,
          roundness: 0.48,
        },
        nodes: [
          {
            color: '#1b7a46',
            surface: {
              type: 'cylinder',
              width: 82,
              height: 42,
              depth: 64,
              roundness: 0.9,
            },
            position: [0, -88, 0],
            rotation: [0, 0, 0],
          },
        ],
      },
      colors: {
        body: '#a8eb5b',
        eyes: '#1b193e',
      },
      face: {
        eyes: { width: 1, height: 1, gap: 1, shiftY: -0.04 },
        mouth: {
          enabled: true,
          shape: 'curve',
          curve: 55,
          width: 24,
          height: 8,
          x: 0,
          y: 35,
          angle: 0,
        },
        perspective: 1.3,
      },
    },
  },
  {
    id: 'trophy-tau',
    name: 'Trophy Tau',
    role: 'Business Growth Strategist',
    tagline: 'Business chalana aur Brand banana, dono alag khel hain!',
    englishTagline: 'Business Growth and Brand Building are the Key to Success!',
    image: '/studio/trophy-tau.jpg',
    englishImage: '/studio/en/trophy-tau.jpg',
    defaultState: 'proud',
    defaultFace: 'Star',
    character: {
      name: 'Trophy Tau',
      body: {
        primary: {
          type: 'cylinder',
          width: 156,
          height: 162,
          depth: 132,
          roundness: 0.6,
        },
        nodes: [
          {
            color: '#b197ff',
            surface: {
              type: 'sphere',
              width: 46,
              height: 62,
              depth: 32,
              roundness: 1,
            },
            position: [-86, -6, 0],
            rotation: [0, 0, 0],
          },
          {
            color: '#b197ff',
            surface: {
              type: 'sphere',
              width: 46,
              height: 62,
              depth: 32,
              roundness: 1,
            },
            position: [86, -6, 0],
            rotation: [0, 0, 0],
          },
        ],
      },
      colors: {
        body: '#b197ff',
        eyes: '#1b193e',
      },
      face: {
        eyes: { width: 1, height: 1, gap: 1, shiftY: -0.03 },
        mouth: {
          enabled: true,
          shape: 'curve',
          curve: 45,
          width: 22,
          height: 6,
          x: 0,
          y: 34,
          angle: 0,
        },
        perspective: 1.4,
      },
    },
  },
  {
    id: 'notebook-nani',
    name: 'Notebook Nani',
    role: 'Content & Storytelling Coach',
    tagline: 'Sahi kahani kaho — log judenge, yaad rakhenge!',
    englishTagline: 'I write beautiful content, tell great stories, and help you grow!',
    image: '/studio/notebook-nani.jpg',
    englishImage: '/studio/en/notebook-nani.jpg',
    defaultState: 'happy',
    defaultFace: 'happy',
    character: {
      name: 'Notebook Nani',
      body: {
        primary: {
          type: 'cube',
          width: 158,
          height: 164,
          depth: 118,
          roundness: 0.56,
        },
        nodes: [
          {
            color: '#b8bcc4',
            surface: {
              type: 'sphere',
              width: 78,
              height: 54,
              depth: 64,
              roundness: 1,
            },
            position: [0, -86, -8],
            rotation: [0, 0, 0],
          },
        ],
      },
      colors: {
        body: '#ffe670',
        eyes: '#1b193e',
      },
      face: {
        eyes: { width: 1, height: 1, gap: 1, shiftY: -0.02 },
        mouth: {
          enabled: true,
          shape: 'curve',
          curve: 50,
          width: 22,
          height: 7,
          x: 0,
          y: 34,
          angle: 0,
        },
        perspective: 1.3,
      },
    },
  },
]
