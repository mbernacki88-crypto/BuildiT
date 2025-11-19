export const projects = [
  {
    id: '1',
    title: 'Build a Modern Birdhouse',
    description: 'A sleek, modern birdhouse design that attracts local birds and looks great in your garden.',
    thumbnail: 'https://images.unsplash.com/photo-1544967082-d9d3f426632a?auto=format&fit=crop&q=80&w=800',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', // Placeholder
    difficulty: 'Beginner',
    timeEstimate: '2 hours',
    tools: [
      { id: 't1', name: 'Hammer', checked: false },
      { id: 't2', name: 'Hand Saw', checked: false },
      { id: 't3', name: 'Tape Measure', checked: false },
      { id: 't4', name: 'Sandpaper', checked: false }
    ],
    materials: [
      { id: 'm1', name: 'Cedar Wood Plank (1x6)', checked: false },
      { id: 'm2', name: 'Wood Glue', checked: false },
      { id: 'm3', name: 'Nails (1.5 inch)', checked: false },
      { id: 'm4', name: 'Outdoor Paint', checked: false }
    ],
    steps: [
      { id: 1, text: 'Measure and mark your cuts on the cedar plank according to the schematic.', image: 'https://images.unsplash.com/photo-1504198458649-3128b932f49e?auto=format&fit=crop&q=80&w=800' },
      { id: 2, text: 'Cut the pieces using your hand saw. Be sure to cut straight lines.', image: 'https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?auto=format&fit=crop&q=80&w=800' },
      { id: 3, text: 'Sand all edges to remove splinters and smooth the surface.', image: 'https://images.unsplash.com/photo-1611021061285-19a87a5a4dce?auto=format&fit=crop&q=80&w=800' },
      { id: 4, text: 'Assemble the walls using wood glue and nails.', image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=800' },
      { id: 5, text: 'Attach the roof and base. Paint if desired.', image: 'https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?auto=format&fit=crop&q=80&w=800' }
    ]
  },
  {
    id: '2',
    title: 'Floating Wall Shelf',
    description: 'Create a minimalist floating shelf to display your favorite books and plants.',
    thumbnail: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?auto=format&fit=crop&q=80&w=800',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    difficulty: 'Intermediate',
    timeEstimate: '4 hours',
    tools: [
      { id: 't1', name: 'Drill', checked: false },
      { id: 't2', name: 'Level', checked: false },
      { id: 't3', name: 'Stud Finder', checked: false }
    ],
    materials: [
      { id: 'm1', name: 'Oak Board', checked: false },
      { id: 'm2', name: 'Floating Shelf Bracket', checked: false },
      { id: 'm3', name: 'Wall Anchors', checked: false }
    ],
    steps: [
      { id: 1, text: 'Locate studs in the wall using a stud finder.', image: 'https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?auto=format&fit=crop&q=80&w=800' },
      { id: 2, text: 'Install the bracket level on the wall.', image: 'https://images.unsplash.com/photo-1504198458649-3128b932f49e?auto=format&fit=crop&q=80&w=800' },
      { id: 3, text: 'Slide the shelf onto the bracket.', image: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?auto=format&fit=crop&q=80&w=800' }
    ]
  },
  {
    id: '3',
    title: 'Wooden Planter Box',
    description: 'A sturdy planter box for your patio or balcony garden.',
    thumbnail: 'https://images.unsplash.com/photo-1622383563227-044011358d42?auto=format&fit=crop&q=80&w=800',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    difficulty: 'Beginner',
    timeEstimate: '3 hours',
    tools: [
      { id: 't1', name: 'Drill', checked: false },
      { id: 't2', name: 'Saw', checked: false }
    ],
    materials: [
      { id: 'm1', name: 'Treated Lumber', checked: false },
      { id: 'm2', name: 'Deck Screws', checked: false }
    ],
    steps: [
      { id: 1, text: 'Cut lumber to size.', image: 'https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?auto=format&fit=crop&q=80&w=800' },
      { id: 2, text: 'Screw sides together.', image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=800' },
      { id: 3, text: 'Drill drainage holes.', image: 'https://images.unsplash.com/photo-1622383563227-044011358d42?auto=format&fit=crop&q=80&w=800' }
    ]
  }
];
