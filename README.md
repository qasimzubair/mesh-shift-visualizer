# 
An interactive web application that simulates and visualizes circular q-shift operations on a 2D mesh topology. Perfect for understanding parallel computing permutation algorithms.

## 
**[Live Application](https://mesh-shift-visualizer.vercel.app)** - Click to view the interactive visualizer

## 
In parallel computing, a circular q-shift is a fundamental permutation operation where node i transfers its data to node (i + q) mod p. On a 2D mesh topology, this operation is implemented efficiently in two stages:

- **Stage 1 - Row Shift**: Each node shifts within its row by `(p)` positionsmod 
- **Stage 2 - Column Shift**: Each node shifts within its ` positionspq / by `

This visualizer demonstrates why this 2-stage approach is significantly more efficient than a naive ring-based circular shift.

 Features## 

### Interactive Controls
- Select mesh size p (4, 9, 16, 25, 36, 49, 64 - must be perfect squares)
- Enter shift amount q (1 to p-1)
- Input validation with helpful error messages
- Run and reset animations

### Visual Mesh Grid
p grid renderingp -  
- Each node displays its index (N0, N1, etc.) and current data value
- Color-coded animations highlighting active nodes during shifts
- Smooth transitions and responsive design

### Step-by-Step Animation
- **Stage 1 Visualization**: Watch each row shift progressively
- **Stage 2 Visualization**: Watch each column shift progressively
- Intermediate state display between stages
- Before/After state comparison

### Complexity Analysis Panel
Real-time metrics showing:
- Row shift amount: `(p)`mod 
- Column `pq / amount: `
- Total mesh steps
- Ring-based algorithm steps (naive approach)
- Efficiency comparison with bar charts
- Mathematical formulas displayed

## 
```
mesh-shift-visualizer/
 public/
 src/
 components/   
 MeshGrid.jsx          # Grid visualization      
 MeshGrid.css      
 ControlPanel.jsx      # User input controls      
 ControlPanel.css      
 ComplexityPanel.jsx   # Analysis metrics      
 ComplexityPanel.css      
 utils/   
 shiftLogic.js         # Pure algorithm implementations      
 App.js   
 App.css   
 index.js   
 .gitignore
 package.json
 README.md
```

## 
### Circular Shift Implementation

```javascript
// Stage 1: Row Shift
const rowShiftAmount = q % gridSize;
for each node at (row, col):
    newCol = (col + rowShiftAmount) % gridSize
    receive data from (row, newCol)

// Stage 2: Column Shift
const colShiftAmount = floor(q / gridSize);
for each node at (row, col):
    newRow = (row + colShiftAmount) % gridSize
    receive data from (newRow, col)
```

### Complexity Analysis

For a p-node 2D mesh (p = )):gridSize
- **Mesh `pq / p) + mod 
- **Ring Steps (Naive)**: `min{q, p - q}`
- **Efficiency**: `(Ring Steps - Mesh Steps) / Ring Steps  100%`

## 
### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Setup

```bash
# Clone repository
git clone https://github.com/yourusername/mesh-shift-visualizer.git
cd mesh-shift-visualizer

# Install dependencies
npm install

# Start development server
npm start
```

The application will open at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

This creates optimized production build in the `build/` directory.

## 
### Option 1: Direct from GitHub (Recommended)

1. Push repository to GitHub
2. Sign in to [Vercel](https://vercel.com)
 "Project"
4. Import your GitHub repository
5. Click "Deploy"

Vercel will automatically detect it's a React app and configure the build settings.

### Option 2: Deploy via Vercel CLI

```bash
npm i -g vercel
vercel
```

## 
1. **Set Mesh Size (p)**: Use the dropdown to select a perfect square (4-64)
2. **Set Shift Amount (q)**: Enter any value between 1 and p-1
3. **Click "Run Animation"**: Watch the two-stage circular shift in action
4. **Observe Complexity Panel**: See why mesh topology is more efficient
5. **Click "Reset"**: Start over with new parameters

### Example: p=16, q=5

- Grid: 44 mesh
- Row shift: 5 mod 4 = 1 position
- Column 5/ = 1 position4shift: 
- **Mesh steps**: 1 + 1 = 2
- **Ring steps**: min{5, 11} = 5
- **Efficiency**: 60% fewer steps!

## 
- Modern UI with gradient backgrounds
- Smooth animations and transitions
- Responsive design for all devices
- Professional styling and accessibility

## 
### shiftLogic.js

Core algorithm implementations:
- `isPerfectSquare(p)`: Validates mesh size
- `performCircularShift(data, q, gridSize)`: Complete shift algorithm
- `calculateComplexity(p, q)`: Generates metrics
- `generateStage1Steps()`: Row shift animation steps
- `generateStage2Steps()`: Column shift animation steps

## 
### Why 2-Stage is Efficient

A circular shift on a mesh decomposes into independent horizontal and vertical shifts:

1. **Stage 1 (Row Shift)**: Horizontal shifts within rows
   - Parallelizable across all rows
   - Movement: `p` positionsmod 

2. **Stage 2 (Column Shift)**: Vertical shifts within columns
   - Parallelizable across all columns  
` positionspq / Movement: `

This reduces steps from `min{q, p-q}` (ring) ` (mesh).pq / p) + mod 

## 
MIT License - feel free to use in your projects!

---

Created as an educational tool for parallel computing visualization.
