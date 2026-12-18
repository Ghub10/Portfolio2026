// Data for the "Robotics & Automation" project cards.
// Paths point to the folders in /public/projects/.
// When you create the GitHub repos, paste their URLs into `github`.
export const automationProjects = [
  {
    id: 'fanuc-pick-place',
    title: 'FANUC Pick-and-Place Robot Cell',
    label: 'Study simulation · built with AI',
    description:
      'A robot picks blocks from an infeed table and stacks six on a pallet, three across and two high. The teach pendant program runs line by line, using frames, registers, offsets and gripper I/O.',
    tags: ['FANUC', 'Teach Pendant (TP)', 'Palletizing', 'Robot I/O'],
    image: '/projects/fanuc-pick-place/thumbnail.jpg',
    imageAlt: 'Simulated FANUC robot arm stacking blocks on a pallet beside a teach pendant program',
    demo: '/projects/fanuc-pick-place/',
    video: '/projects/fanuc-pick-place/pick-place-demo.mp4',
    pdf: '/projects/fanuc-pick-place/fanuc-tp-program.pdf',
    pdfLabel: 'Program PDF',
    github: 'https://github.com/Ghub10/fanuc-pick-and-place-simulation',
  },
  {
    id: 'start-stop',
    title: 'Start/Stop Motor Circuit',
    label: 'Study simulation · built with AI',
    description:
      'Press Start and the motor keeps running; press Stop and it turns off. Live ladder logic with a seal-in circuit, a fail-safe normally closed Stop and a commented ladder print.',
    tags: ['Ladder Logic', 'CompactLogix', 'Seal-in Circuit', 'I/O List'],
    image: '/projects/start-stop/thumbnail.jpg',
    imageAlt: 'Simulated trainer panel with run and stop lights beside live ladder logic',
    demo: '/projects/start-stop/',
    video: '/projects/start-stop/start-stop-demo.mp4',
    pdf: '/projects/start-stop/start-stop-ladder-logic.pdf',
    pdfLabel: 'Ladder logic PDF',
    github: 'https://github.com/Ghub10/start-stop-motor-circuit-simulation',
  },
];
