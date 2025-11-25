export interface Founder {
  name: string;
  company: string;
  batch: string;
  description: string;
  email: string;
  img: string;
}

export const FOUNDERS_DATA: Founder[] = [
  { name: "Elena Rodriguez", company: "NeuroSync", batch: "S25", description: "Brain-computer interfaces for rapid learning.", email: "elena@neurosync.ai" },
  { name: "David Chen", company: "IonDrive", batch: "S25", description: "Next-gen solid state propulsion for satellites.", email: "david@iondrive.space" },
  { name: "Sarah Al-Fayed", company: "BioGlaze", batch: "W25", description: "Edible bioplastics for food packaging.", email: "sarah@bioglaze.co" },
  { name: "James Thorne", company: "Aether", batch: "W25", description: "Atmospheric carbon capture at scale.", email: "james@aether.earth" },
  { name: "Maya Patel", company: "MediMod", batch: "X25", description: "Modular robotic surgery assistants.", email: "maya@medimod.tech" },
  { name: "Liam O'Connor", company: "SkyFarm", batch: "F25", description: "Vertical farming infrastructure for cities.", email: "liam@skyfarm.io" },
  { name: "Yuki Tanaka", company: "CodeFlow", batch: "S24", description: "AI that maintains legacy codebases autonomously.", email: "yuki@codeflow.dev" },
  { name: "Marcus Johnson", company: "Vitalis", batch: "S24", description: "Continuous non-invasive blood glucose monitoring.", email: "marcus@vitalis.health" },
  { name: "Olivia Wu", company: "ConstructAI", batch: "W24", description: "Generative design for sustainable architecture.", email: "olivia@construct.ai" },
  { name: "Alexei Volkov", company: "FusionCore", batch: "W24", description: "Compact magnetic confinement fusion.", email: "alexei@fusioncore.energy" },
  { name: "Priya Gupta", company: "SecureMesh", batch: "X24", description: "Decentralized internet infrastructure for remote areas.", email: "priya@securemesh.net" },
  { name: "Jordan Lee", company: "HoloMeet", batch: "F24", description: "Light-field displays for telepresence.", email: "jordan@holomeet.com" }
].map(f => ({
  ...f,
  img: `https://api.dicebear.com/7.x/avataaars/svg?seed=${f.name}&backgroundColor=18181b,27272a&clothing=blazerAndShirt,collarAndSweater&clothingColor=3b82f6,8b5cf6,f43f5e&skinColor=edb98a,f8d25c,ffdbb4`
}));
