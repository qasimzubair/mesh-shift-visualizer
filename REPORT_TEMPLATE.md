# Technical Report Template - Mesh Circular Shift Visualizer

## Section 1: Introduction (~0.5 pages)

### Problem Statement
A circular q-shift is a fundamental operation in parallel computing where each node i must transmit its data to node (i + q) mod p. On a mesh p processors, this operation must be implemented efficiently.With  

### Why Visualization Matters
- Helps students understand the 2-stage decomposition strategy
- Shows real-time animation of data movement
- Compares efficiency against naive ring topology approaches
- Interactive exploration of different p and q values

### Example Application
This visualizer demonstrates the technique on a 44 (p=16) mesh, showing how the operation can be split into horizontal and vertical shifts that can be parallelized.

---

## Section 2: Algorithm Description (~1 page)

### Circular Shift Formulation
For a circular q-shift on a p-node mesh (p):P  = 
- **Node mapping**: Node i sends data to node (i + q) mod p
- **2D representation**: Convert 1D index i to 2D coordinates (row, col)

### Stage 1: Row Shift
Each node at position (row, col) shifts horizontally:
```
new_col = (col + (pmod mod 
```
- Amount: p positions to the rightmod 
- Direction: Horizontal within each row
- p) steps (pipelined)O(

### Stage 2: Column Shift  
Each node at position (row, col) shifts vertically:
```
pmod pq / row + 
```
 positions downwardpq / Amount: 
- Direction: Vertical within each column
- p) steps (pipelined)O(

### Worked Example: p=16, q=5

**Grid: 16 = 4)**mesh (

Node indices:
```
 0  1  2  3
 4  5  6  7
 8  9 10 11
12 13 14 15
```

**Stage 1 Analysis:**
- Row shift: 5 mod 4 = 1
- Each node moves 1 position right in its row
 receives from (row=1, col=0) = Node 4
 receives from (row=1, col=1) = Node 5
- etc.

**Stage 2 Analysis:**
- Column 5/ = 1  4shift: 
- Each node moves 1 position down in its column
 receives from (row=0, col=1) = Node 1
 receives from (row=1, col=1) = Node 5
- etc.

**Total steps: 2** (1 row + 1 column)

---

## Section 3: Application Architecture (~0.5 pages)

### Component Hierarchy
```
App.js (Main component, state management)
 ControlPanel (User inputs p, q)
 MeshGrid (Visualization)
 AnimationVisualization (Data flow arrows)   
 ComplexityPanel (Metrics display)
```

### Data Flow
1. User selects p and q in ControlPanel
2. ControlPanel calls App's `handleRun(p, q)`
3. App calculates shift using `performCircularShift()`
4. App generates animation steps using `generateStage1Steps()` and `generateStage2Steps()`
5. MeshGrid animates data changes
6. ComplexityPanel updates metrics in real-time

### State Management
- **p, q**: Current mesh size and shift amount
- **currentData**: Initial node data
- **shiftData**: Results after Stage 1 and Stage 2
- **animationState**: Current stage, step number, animating nodes

### Key Utility Functions (shiftLogic.js)
- `performCircularShift(data, q, gridSize)`: Complete algorithm
- `calculateComplexity(p, q)`: Generate efficiency metrics
- `generateStage1Steps()` / `generateStage2Steps()`: Animation sequences

---

## Section 4: Complexity Analysis (~1 page)

### Mesh Topology Efficiency

**Mesh Steps Formula:**
```
Mesh pq / p) + mod 
```

**Ring Topology Formula (Naive):**
```
Ring Steps = min{q, p - q}
```

**Efficiency Gain:**
```
Gain % = ((Ring Steps - Mesh Steps) / Ring Steps)  100%
```

### Comparison Table

| p | q | Row Shift | Col Shift | Mesh Steps | Ring Steps | Gain % |
|---|---|-----------|-----------|-----------|----------|--------|
| 16 | 3 | 3 mod 4=3/=0 | 3 | min(3,13)=3 | 0% |43 | 
| 16 | 5 | 5 mod 4=5/=1 | 2 | min(5,11)=5 | 60% |41 | 
| 16 | 7 | 7 mod 4=7/=1 | 4 | min(7,9)=7 | 43% |43 | 
| 64 | 3 | 3 mod 8=3/=0 | 3 | min(3,61)=3 | 0% |83 | 
| 64 | 5 | 5 mod 8=5/=0 | 5 | min(5,59)=5 | 0% |85 | 
| 64 | 7 | 7 mod 8=7/=0 | 7 | min(7,57)=7 | 0% |87 | 

### Key Insights
1. Mesh is most efficient when both row and column shifts are significant
2. Example p=16, q=5: **60% reduction** in steps
3. Mesh p) steps p, while ring can be O(p/2)by O(
4. For large p, mesh advantage becomes dramatic

---

## Section 5: Deployment Guide (~0.5 pages)

### GitHub Repository
1. Create new public repo: `mesh-shift-visualizer`
2. Push commits: `git push -u origin main`
3. Verify all files present and commits visible

### Vercel Deployment
1. Sign up at vercel.com
 Import from GitHub
3. Select repository
4. Vercel auto-detects React configuration
5. Click Deploy
6. Get live URL

### Local Testing
```bash
npm install
npm start          # Development server
npm run build      # Production build
```

### Verification
- [ ] App loads at https://mesh-shift-visualizer.vercel.app
- [ ] p=16, q=5 works smoothly
- [ ] Stage 1 and Stage 2 animate separately
- [ ] Complexity panel updates
- [ ] Responsive on mobile

---

## Section 6: Screenshots (3+ required)

### Screenshot 1: Initial State
- Show 44 mesh grid at p=16
- All nodes in initial position
- ComplexityPanel showing metrics
- Control panel with inputs
- **Include live URL visibly**

### Screenshot 2: Mid-Animation (Stage 1)
- Show animated nodes highlighted
- Directional arrows visible
- Stage indicator showing "Stage 1: Row Shift"
- Active node counter

### Screenshot 3: Final State
- Show completed animation
- All nodes have moved to final positions
- ComplexityPanel showing efficiency (60% for q=5)
- Stage indicator showing "Complete"

### Optional Additional Screenshots
- Stage 2 animation in progress
- Different p value (p=25, p=64)
- Mobile responsive view

---

## References

1. Quinn, M. J. "Parallel Computing: Theory and Practice", 2nd Edition
2. Leighton, F. T. "Introduction to Parallel Algorithms and Architectures"
3. Kumar, V., Grama, A., Gupta, A., Karypis, G. "Introduction to Parallel Computing"

---

## Appendix: Algorithm Pseudocode

```
Algorithm: CircularQShift(data, q, gridSize)
Input: data array [0..p-1], shift amount q, pdimension 
Output: final shifted data

Stage 1 - Row Shift:
     q mod gridSizerowShift 
    for each node i in [0..p-1]:
        (row,  Convert1DTo2D(i, gridSize)col) 
         (col + rowShift) mod gridSizenewCol 
         Convert2DTo1D(row, newCol, gridSize)sourceIndex 
        intermediate[ data[sourceIndex]i] 
    
Stage 2 - Column Shift:
     floor(q / gridSize)colShift 
    for each node i in [0..p-1]:
        (row,  Convert1DTo2D(i, gridSize)col) 
         (row + colShift) mod gridSizenewRow 
         Convert2DTo1D(newRow, col, gridSize)sourceIndex 
        result[ intermediate[sourceIndex]i] 
    
return result
```

---

**Total Pages: 3-5**
**Recommendation: 4-5 pages with all sections**
