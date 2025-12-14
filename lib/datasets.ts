import { IDataset } from "@/types/dataset.type";

export const allDatasets: IDataset[] = [
 {
  id: 1,
  title: "Advanced Calculus Challenge Set",
  description:
   "Multi-variable calculus problems with step-by-step solutions and difficulty ratings. Includes optimization, integration techniques, and vector calculus.",
  longDescription: `This comprehensive dataset contains over 450 carefully curated calculus problems spanning multiple areas of advanced mathematics. Each problem includes detailed step-by-step solutions, difficulty ratings, and pedagogical notes.

**What's Included:**
- Multi-variable calculus problems with complete solutions
- Optimization problems with real-world applications
- Vector calculus and field theory exercises
- Integration techniques and advanced methods
- Proof-based problems for theoretical understanding

**Perfect for:**
- Training mathematical reasoning models
- Testing calculus problem-solving capabilities
- Benchmarking AI performance on complex mathematics
- Research in automated theorem proving`,
  price: "$29.99",
  priceValue: 29.99,
  rating: 4.9,
  downloads: 1247,
  category: "Mathematics",
  difficulty: "Expert",
  size: "2.3 GB",
  number_of_files: 450,
  zip_file_path: "",
  lastUpdated: "Jan 15",
  tags: ["Calculus", "Optimization", "Vector Analysis"],
  sampleProblems: [
   "Find the critical points of f(x,y) = x³ + y³ - 3xy",
   "Evaluate ∮C F·dr where F = (y², x²) and C is the unit circle",
   "Prove that the gradient of f(x,y) = xy is perpendicular to level curves",
  ],
 },
 {
  id: 2,
  title: "Quantum Mechanics Problem Bank",
  description:
   "Comprehensive quantum physics problems covering wave functions, operators, and measurements. Perfect for testing quantum reasoning capabilities.",
  longDescription: `An extensive collection of quantum mechanics problems designed to challenge AI models with complex physical reasoning. Each problem includes detailed solutions and physical interpretations.

**What's Included:**
- Wave function normalization and probability calculations
- Operator algebra and commutation relations
- Time evolution and Schrödinger equation solutions
- Measurement theory and quantum states
- Perturbation theory applications

**Perfect for:**
- Testing physics reasoning capabilities
- Training models on quantum mechanical concepts
- Benchmarking scientific problem-solving
- Research in AI understanding of quantum physics`,
  price: "$19.99",
  priceValue: 19.99,
  rating: 4.8,
  downloads: 892,
  category: "Physics",
  difficulty: "Advanced",
  size: "1.8 GB",
  number_of_files: 320,
  zip_file_path: "",
  lastUpdated: "Jan 12",
  tags: ["Quantum", "Wave Functions", "Operators"],
  sampleProblems: [
   "Calculate the expectation value of momentum for a particle in a box",
   "Find the energy eigenvalues for a quantum harmonic oscillator",
   "Determine the probability of measuring spin-up for an electron",
  ],
 },
 {
  id: 3,
  title: "Protein Folding Prediction Dataset",
  description:
   "Molecular structures and folding patterns for machine learning applications. Includes 3D coordinates and energy calculations.",
  price: "$24.99",
  priceValue: 24.99,
  rating: 4.7,
  downloads: 634,
  category: "Biology",
  difficulty: "Expert",
  size: "4.1 GB",
  number_of_files: 780,
  zip_file_path: "",
  lastUpdated: "Jan 10",
  tags: ["Proteins", "Molecular", "3D Structure"],
 },
 {
  id: 4,
  title: "Differential Equations Solver Challenges",
  description:
   "Complex differential equations with analytical and numerical solutions. Covers ODEs, PDEs, and boundary value problems.",
  price: "$22.99",
  priceValue: 22.99,
  rating: 4.6,
  downloads: 523,
  category: "Mathematics",
  difficulty: "Expert",
  size: "1.5 GB",
  number_of_files: 280,
  zip_file_path: "",
  lastUpdated: "2025-08",
  tags: ["Differential Equations", "ODEs", "PDEs"],
 },
 {
  id: 5,
  title: "Thermodynamics & Statistical Mechanics",
  description:
   "Advanced thermodynamics problems with statistical mechanics applications. Includes phase transitions and critical phenomena.",
  price: "$26.99",
  priceValue: 26.99,
  rating: 4.8,
  downloads: 756,
  category: "Physics",
  difficulty: "Advanced",
  size: "2.7 GB",
  number_of_files: 410,
  zip_file_path: "",
  lastUpdated: "Jan 5",
  tags: ["Thermodynamics", "Statistical Mechanics", "Phase Transitions"],
 },
 {
  id: 6,
  title: "Organic Chemistry Reaction Mechanisms",
  description:
   "Comprehensive organic reaction mechanisms with stereochemistry and kinetics. Perfect for chemical reasoning tasks.",
  price: "$21.99",
  priceValue: 21.99,
  rating: 4.5,
  downloads: 445,
  category: "Chemistry",
  difficulty: "Advanced",
  size: "3.2 GB",
  number_of_files: 590,
  zip_file_path: "",
  lastUpdated: "Jan 3",
  tags: ["Organic Chemistry", "Mechanisms", "Stereochemistry"],
 },
];

export const getDatasetById = (id: number): IDataset | undefined => {
 return allDatasets.find((dataset) => dataset.id === id);
};
