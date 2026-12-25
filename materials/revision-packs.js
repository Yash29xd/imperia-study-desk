// Original supplementary study notes and practice, mapped to planner topic indices. Not official exam questions.
const topicPacks={
  "a": [
    [
      "Set notation",
      "A={1,2,3} contains three elements. ∈ means belongs; ⊆ means subset.",
      "A∪B contains all distinct elements; A∩B only common elements; A\\B removes elements of B.",
      "Complement Aᶜ=U\\A requires a universal set U.",
      "For A={1,2,3}, B={2,4}: union={1,2,3,4}; intersection={2}; difference={1,3}.",
      [
        [
          "A={2,4,6}, B={4,8}. Find union and intersection.",
          "{2,4,6,8}; {4}."
        ],
        [
          "U={1,2,3,4,5}, A={2,5}. Find Aᶜ.",
          "{1,3,4}."
        ],
        [
          "Is {2} a subset of {2,3}? Is 2 an element?",
          "Yes to both; distinguish a set from an element."
        ]
      ]
    ],
    [
      "Complex arithmetic",
      "i²=−1; z=a+bi. Re z=a, Im z=b; conjugate z̄=a−bi.",
      "|z|=√(a²+b²). Add componentwise; multiply and replace i² by −1.",
      "Divide by multiplying numerator and denominator by the denominator’s conjugate.",
      "(2+3i)(1−2i)=2−4i+3i−6i²=8−i. |3−4i|=5.",
      [
        [
          "(4−i)+(2+3i)",
          "6+2i."
        ],
        [
          "(1+i)²",
          "1+2i+i²=2i."
        ],
        [
          "(3+i)/(1−i)",
          "Multiply by (1+i): (2+4i)/2=1+2i."
        ]
      ]
    ],
    [
      "Polar form and polynomials",
      "z=r(cos θ+i sin θ), r=|z|. Choose θ using the quadrant.",
      "De Moivre: zⁿ=rⁿ(cos nθ+i sin nθ). Roots use angles (θ+2πk)/n, k=0,…,n−1.",
      "Factor theorem: p(a)=0 iff x−a divides p(x).",
      "z²=−4=4(cos π+i sin π), so roots 2i and −2i.",
      [
        [
          "Write 1+i in polar form.",
          "√2(cos π/4+i sin π/4)."
        ],
        [
          "Find cube roots of 1.",
          "1, −1/2+i√3/2, −1/2−i√3/2."
        ],
        [
          "Factor x³−1.",
          "(x−1)(x²+x+1)."
        ]
      ]
    ],
    [
      "Matrix operations",
      "A matrix is rows × columns; AB requires columns of A = rows of B. Entry (i,j) is row i dot column j.",
      "For [[a,b],[c,d]], det=ad−bc. Inverse exists only when det≠0; A⁻¹=(1/det)[[d,−b],[−c,a]].",
      "I is the identity; verify A A⁻¹=I. Matrix multiplication is generally not commutative.",
      "A=[[2,1],[1,1]]: det=1; inverse=[[1,−1],[−1,2]]. Product is I.",
      [
        [
          "Find det [[3,2],[1,4]].",
          "12−2=10."
        ],
        [
          "Find inverse [[2,0],[0,3]].",
          "[[1/2,0],[0,1/3]]."
        ],
        [
          "Multiply [[1,2],[0,1]] by [[2,1],[1,0]].",
          "[[4,1],[1,0]]."
        ]
      ]
    ],
    [
      "Gaussian elimination",
      "Write augmented matrix [A|b]. Allowed row operations: swap, multiply by nonzero scalar, add a multiple of another row.",
      "Make leading nonzero entries (pivots) staircase down; back-substitute to find variables.",
      "A row [0 … 0 | nonzero] means inconsistent; a zero row adds no condition.",
      "x+y=5, x−y=1. R₂←R₂−R₁ gives −2y=−4: y=2, x=3.",
      [
        [
          "Solve x+2y=7, 2x+y=5.",
          "x=1,y=3 (eliminate x)."
        ],
        [
          "Solve x+y=2, 2x+2y=4.",
          "Infinite: x=2−t,y=t."
        ],
        [
          "Solve x+y=2, 2x+2y=5.",
          "No solution: elimination gives 0=1."
        ]
      ]
    ],
    [
      "Rank and pivots",
      "Rank is the number of independent rows/columns, equivalently nonzero pivot rows in echelon form.",
      "Number of free variables = number of columns − rank(A). Rank(A)=rank([A|b]) iff consistent.",
      "If consistent and rank=n variables, unique; otherwise infinitely many. A contradictory row increases augmented rank.",
      "x+2y=5 and 2x+4y=10: subtract twice the first row; rank=1, y=t, x=5−2t.",
      [
        [
          "Rank [[1,2],[2,4]]?",
          "1 (rows multiples)."
        ],
        [
          "Rank [[1,0],[0,1]]?",
          "2."
        ],
        [
          "A consistent system has 4 unknowns and rank 2. How many free variables?",
          "2; infinitely many solutions."
        ]
      ]
    ],
    [
      "Span and independence",
      "Span(v₁,…,vₖ) is every linear combination c₁v₁+…+cₖvₖ.",
      "Independent means c₁v₁+…+cₖvₖ=0 only when every cᵢ=0.",
      "Place vectors as columns and row reduce; pivot in every column ⇔ independent.",
      "(1,0),(2,0),(0,1) are dependent since v₂=2v₁, but span ℝ².",
      [
        [
          "Are (1,2),(2,4) independent?",
          "No; second is twice first."
        ],
        [
          "Does (1,0),(0,1) span ℝ²?",
          "Yes; (x,y)=x(1,0)+y(0,1)."
        ],
        [
          "Express (3,5) using (1,1),(0,1).",
          "3(1,1)+2(0,1)."
        ]
      ]
    ],
    [
      "Basis and dimension",
      "A basis is a spanning set with no redundant vectors (linearly independent).",
      "Dimension is the number of vectors in any basis.",
      "For a column space use original columns corresponding to pivot columns after elimination.",
      "v₁=(1,2,3), v₂=2v₁, v₃=(0,1,1). v₁,v₃ independent, span all three; dimension 2.",
      [
        [
          "Basis and dimension of ℝ³?",
          "(1,0,0),(0,1,0),(0,0,1); 3."
        ],
        [
          "Basis of span{(2,4),(1,2)}?",
          "{(1,2)}; dimension 1."
        ],
        [
          "Can 4 vectors form a basis for ℝ³?",
          "No, any basis has exactly 3."
        ]
      ]
    ],
    [
      "Subspaces and nullspace",
      "A subspace contains 0 and is closed under addition and scalar multiplication.",
      "Nullspace ker A={x:Ax=0}. Solve homogeneous system and express free variables as vectors.",
      "rank(A)+nullity(A)=number of columns. A shifted plane not through origin is not a subspace.",
      "x+y+z=0 → x=−s−t, y=s,z=t; basis (−1,1,0),(−1,0,1).",
      [
        [
          "Is x+y=1 a subspace of ℝ²?",
          "No: zero vector does not satisfy it."
        ],
        [
          "Find ker [1 2].",
          "x=−2y; basis (−2,1)."
        ],
        [
          "A 3×5 matrix has rank 3; nullity?",
          "5−3=2."
        ]
      ]
    ],
    [
      "Vectors, lines and planes",
      "Vector v=(x,y,z); |v|=√(x²+y²+z²); unit vector=v/|v| for v≠0.",
      "Dot product u·v=u₁v₁+u₂v₂+u₃v₃=|u||v|cos θ. Orthogonal ⇔ dot=0. Cross product gives a vector perpendicular to both operands.",
      "Line through p parallel to d: r=p+td; coordinates x=pₓ+tdₓ, etc. Plane through p normal n: n·(r−p)=0. For two direction vectors, n=u×v.",
      "Line through (1,2,3) direction (2,−1,0): (x,y,z)=(1+2t,2−t,3). Plane through origin normal (1,2,3): x+2y+3z=0.",
      [
        [
          "Find length and unit vector of (3,4,0).",
          "Length 5; unit=(3/5,4/5,0)."
        ],
        [
          "Are (1,2,0) and (2,−1,0) perpendicular?",
          "1·2+2·(−1)=0, yes."
        ],
        [
          "Line through (2,0,1) parallel to (1,3,−1).",
          "(2+t,3t,1−t)."
        ],
        [
          "Plane through (1,2,0) normal (2,−1,3).",
          "2(x−1)−(y−2)+3z=0 ⇒ 2x−y+3z=0."
        ]
      ]
    ],
    [
      "Linear maps and eigenvalues",
      "T is linear when T(u+v)=T(u)+T(v) and T(cu)=cT(u). Matrix columns are images of basis vectors.",
      "An eigenvector v≠0 satisfies Av=λv; λ measures scaling of that direction.",
      "Find eigenvalues from det(A−λI)=0.",
      "T(x,y)=(x+2y,3y): A=[[1,2],[0,3]]. det(A−λI)=(1−λ)(3−λ), so λ=1,3.",
      [
        [
          "Matrix of T(x,y)=(2x,y−x).",
          "[[2,0],[−1,1]]."
        ],
        [
          "Eigenvalues of [[4,1],[0,2]].",
          "4,2 (triangular diagonal)."
        ],
        [
          "Is T(x)=x+1 linear?",
          "No; T(0)=1."
        ]
      ]
    ],
    [
      "Eigenvectors",
      "Solve (A−λI)v=0 for each eigenvalue. Never choose v=0.",
      "Choose a free parameter and give a nonzero vector; any nonzero multiple is also an eigenvector.",
      "Verify by directly comparing Av and λv.",
      "A=[[2,1],[0,3]], λ=2 gives y=0, v=(1,0). λ=3 gives −x+y=0, v=(1,1).",
      [
        [
          "For diag(4,5), find one eigenvector per eigenvalue.",
          "λ=4: (1,0); λ=5: (0,1)."
        ],
        [
          "For [[1,2],[0,3]], eigenvector for λ=3?",
          "−2x+2y=0 ⇒ (1,1)."
        ],
        [
          "Is (1,0) eigenvector of [[0,1],[1,0]]?",
          "No: maps to (0,1), not a scalar multiple."
        ]
      ]
    ],
    [
      "Diagonalisation",
      "A=PDP⁻¹ when A has n independent eigenvectors. P columns are eigenvectors, D diagonal has corresponding eigenvalues.",
      "Check AP=PD; P must be invertible. Distinct eigenvalues guarantee independent eigenvectors.",
      "Aⁿ=PDⁿP⁻¹. Repeated eigenvalue might lack sufficient independent eigenvectors.",
      "For [[2,1],[0,3]], P=[[1,1],[0,1]], D=diag(2,3). Both sides AP=PD=[[2,3],[0,3]].",
      [
        [
          "Diagonalise diag(1,4).",
          "P=I, D=diag(1,4)."
        ],
        [
          "Is [[2,1],[0,2]] diagonalizable?",
          "No: only one independent eigenvector for λ=2."
        ],
        [
          "If D=diag(2,3), D³?",
          "diag(8,27)."
        ]
      ]
    ],
    [
      "Simulation 1 checklist",
      "Use official rules and permitted aids. Show row reductions, basis reasoning, det computations and geometry equations.",
      "Time the entire official paper; do not reveal solutions before attempting.",
      "For every mistake, log concept, incorrect step and correct method.",
      "Self-check: rank 2 with 3 variables gives one free variable if consistent.",
      [
        [
          "Find rank [[1,2],[3,6]].",
          "1."
        ],
        [
          "Find det [[2,1],[1,2]].",
          "3."
        ],
        [
          "Line through origin parallel to (1,−1,2).",
          "(t,−t,2t)."
        ]
      ]
    ],
    [
      "Repair mistakes",
      "Look at the wrong step rather than copying the answer. Was it arithmetic, definition or method?",
      "Solve an analogous example without looking, then explain the rule aloud.",
      "Reattempt after one day; note whether the same mistake repeats.",
      "If det=0, do not use the inverse formula: the matrix is singular.",
      [
        [
          "Can [[1,2],[2,4]] be inverted?",
          "No, det=0."
        ],
        [
          "What does rank 1 mean for a consistent 2-variable system?",
          "One free variable; infinite solutions."
        ],
        [
          "Find one eigenvector of diag(3,5) for 5.",
          "(0,1)."
        ]
      ]
    ],
    [
      "Simulation 2 checklist",
      "Start with the exact second official simulation. Use only permitted formula sheets.",
      "Check consistency before claiming unique solutions; check eigenvectors by multiplication.",
      "After timed attempt, compare incorrect concepts against simulation 1.",
      "For diag(2,3), determinant=6 and eigenvalues 2,3.",
      [
        [
          "Find inverse of diag(2,4).",
          "diag(1/2,1/4)."
        ],
        [
          "Normal to x+2y−z=4?",
          "(1,2,−1)."
        ],
        [
          "Nullity of 2×4 rank 2 matrix?",
          "2."
        ]
      ]
    ],
    [
      "Algebra final recall",
      "Explain rank, span, basis and kernel; write each definition without notes.",
      "Recall determinant/inverse, Av=λv, A=PDP⁻¹ and geometry equations.",
      "Do not start new topics; redo weak questions.",
      "Rank-nullity: for 3 columns and rank 2, nullity=1.",
      [
        [
          "What makes a set a basis?",
          "Spans the vector space and is independent."
        ],
        [
          "Two perpendicular vectors have what dot product?",
          "0."
        ],
        [
          "How to verify eigenvector?",
          "v≠0 and Av=λv."
        ]
      ]
    ],
    [
      "Linear equations refresher",
      "A linear equation in x,y describes a straight line. Solve both by substitution or elimination.",
      "Two lines intersect once, never (parallel distinct), or coincide (infinitely many solutions).",
      "Multiplying every term by a nonzero constant preserves the equation.",
      "x+y=5, x−y=1. Add: 2x=6 ⇒ x=3; substitute ⇒ y=2.",
      [
        [
          "Solve x+y=8, x−y=2.",
          "x=5,y=3."
        ],
        [
          "Are x+2y=5 and 2x+4y=10 the same line?",
          "Yes. Examples (5,0),(3,1),(1,2)."
        ],
        [
          "Solve x+y=2, x+y=4.",
          "No solution."
        ]
      ]
    ],
    [
      "Matrix basics",
      "Rows horizontal, columns vertical; dimensions m×n. Aᵀ swaps rows/columns.",
      "Addition requires equal dimensions; multiply each entry for scalar multiplication.",
      "Product AB uses row-column dot products; AB dimensions m×p if A=m×n and B=n×p.",
      "[[1,2],[3,4]] times [[1],[2]] = [[1+4],[3+8]]=[[5],[11]].",
      [
        [
          "Dimensions of [[1,2,3],[4,5,6]]?",
          "2×3."
        ],
        [
          "Add [[1,2],[3,4]] and [[0,3],[−1,2]].",
          "[[1,5],[2,6]]."
        ],
        [
          "If A is 2×3 and B 3×2, size of AB and BA?",
          "AB 2×2, BA 3×3."
        ]
      ]
    ]
  ],
  "m": [
    [
      "Real numbers and intervals",
      "ℕ natural, ℤ integers, ℚ rational, ℝ all real numbers. An irrational cannot be written as integer ratio.",
      "[a,b] includes endpoints; (a,b) excludes them. Reverse inequality when multiplying/dividing by negative.",
      "Upper/lower bounds need not belong to set. Supremum=least upper bound; infimum=greatest lower bound.",
      "|x−2|<3 ⇒ −3<x−2<3 ⇒ −1<x<5. For {1/n:n≥1}, sup=1, inf=0.",
      [
        [
          "Solve x²≤9.",
          "[−3,3]."
        ],
        [
          "Solve −2x>6.",
          "x<−3."
        ],
        [
          "Find inf and sup of (2,7).",
          "Inf=2, sup=7; neither attained."
        ]
      ]
    ],
    [
      "Sequences",
      "A sequence assigns aₙ to each positive integer n. Increasing if aₙ₊₁≥aₙ; decreasing if ≤.",
      "Bounded means a lower and upper bound exist. Monotone bounded sequences converge.",
      "Limit is the value approached as n→∞; it need not be a term.",
      "aₙ=n/(n+1)=1−1/(n+1) increases toward 1; bounded between 1/2 and 1.",
      [
        [
          "Is 1/n decreasing? Limit?",
          "Yes; 0."
        ],
        [
          "Is (−1)ⁿ bounded and convergent?",
          "Bounded [−1,1], divergent by oscillation."
        ],
        [
          "Limit (2n+3)/(n+1)?",
          "2; divide by n."
        ]
      ]
    ],
    [
      "Limits",
      "Sequence limits use n→∞; function limits examine x approaching a point, not necessarily f(point).",
      "For rational functions at infinity compare highest powers; divide numerator and denominator by that power.",
      "For 0/0 try factoring, rationalization or standard limits; check left/right limits when needed.",
      "lim x→2 (x²−4)/(x−2)=lim (x+2)=4.",
      [
        [
          "lim n→∞ (3n+1)/(n+2)",
          "3."
        ],
        [
          "lim x→3 (x²−9)/(x−3)",
          "6."
        ],
        [
          "lim x→0 |x|/x",
          "Does not exist: left −1, right 1."
        ]
      ]
    ],
    [
      "Series",
      "Series Σaₙ is defined by limit of partial sums Sₙ=a₁+…+aₙ.",
      "Convergence requires aₙ→0, but that alone does not prove convergence.",
      "p-series Σ1/nᵖ converges iff p>1; harmonic Σ1/n diverges.",
      "Σ1/n² converges by p=2; Σ1/n diverges even though its terms tend to zero.",
      [
        [
          "Does Σ n/(n+1) converge?",
          "No; terms tend to 1."
        ],
        [
          "Σ1/n³?",
          "Converges, p=3."
        ],
        [
          "Σ1/√n?",
          "Diverges, p=1/2."
        ]
      ]
    ],
    [
      "Geometric series",
      "A geometric sequence has constant ratio r. Sum first N terms a, ar,…,arᴺ⁻¹ = a(1−rᴺ)/(1−r), r≠1.",
      "Infinite sum = a/(1−r) only for |r|<1. If |r|≥1 and a≠0, diverges.",
      "Check starting index: Σ from n=0 begins at a; from n=1 begins at ar.",
      "Σ(1/3)ⁿ from n=0 is 1/(1−1/3)=3/2.",
      [
        [
          "Sum 2+1+1/2+…",
          "4."
        ],
        [
          "Σ2ⁿ from n=0?",
          "Diverges."
        ],
        [
          "Sum first three terms 3,6,12,…",
          "21."
        ]
      ]
    ],
    [
      "Convergence tests",
      "First check aₙ→0. For nonnegative terms use comparison with known p-series.",
      "Ratio L=lim |aₙ₊₁/aₙ| or root L=lim ⁿ√|aₙ|: L<1 absolute convergence, L>1 divergence, L=1 inconclusive.",
      "Alternating test: magnitudes decrease to zero; then series converges. Test absolute convergence separately.",
      "Σ n/2ⁿ: ratio (n+1)/(2n)→1/2, so converges absolutely.",
      [
        [
          "Σ1/n⁴",
          "Converges by p-series."
        ],
        [
          "Σn!/3ⁿ",
          "Diverges; ratio (n+1)/3→∞."
        ],
        [
          "Σ(−1)ⁿ/n",
          "Converges conditionally by alternating test; absolute harmonic diverges."
        ]
      ]
    ],
    [
      "Continuity",
      "f continuous at a when f(a) exists, lim x→a f(x) exists and equals f(a).",
      "For piecewise functions compare both one-sided limits and the assigned value.",
      "Polynomials continuous everywhere; rational functions continuous where denominator nonzero.",
      "f=x² for x<1, x+c for x≥1. Left 1; right and value 1+c ⇒ c=0.",
      [
        [
          "f=x+2 for x<0, c for x≥0; find c.",
          "c=2."
        ],
        [
          "Is 1/(x−1) continuous at x=1?",
          "No; undefined."
        ],
        [
          "Is |x| continuous at 0?",
          "Yes; both limits and value 0."
        ]
      ]
    ],
    [
      "Derivatives",
      "f′(x)=lim h→0 [f(x+h)−f(x)]/h. It is the instantaneous slope.",
      "Power (xⁿ)′=nxⁿ⁻¹; sum termwise; (uv)′=u′v+uv′.",
      "(u/v)′=(u′v−uv′)/v²; eˣ′=eˣ; sin′=cos, cos′=−sin (radians).",
      "For x²: [(x+h)²−x²]/h=2x+h→2x.",
      [
        [
          "Differentiate 3x⁴−2x+7.",
          "12x³−2."
        ],
        [
          "Differentiate x²sin x.",
          "2x sin x+x² cos x."
        ],
        [
          "Differentiate (x+1)/(x−1).",
          "−2/(x−1)²."
        ]
      ]
    ],
    [
      "Chain rule",
      "For composition f(g(x)), derivative=f′(g(x))g′(x).",
      "Identify outer and inner parts; multiply by derivative of inner part.",
      "Differentiability implies continuity, but not vice versa. A corner has unequal one-sided slopes.",
      "d/dx sin(x²)=cos(x²)·2x.",
      [
        [
          "Differentiate e^(3x).",
          "3e^(3x)."
        ],
        [
          "Differentiate (x²+1)⁵.",
          "10x(x²+1)⁴."
        ],
        [
          "Is |x| differentiable at x=0?",
          "No; slopes −1 and +1."
        ]
      ]
    ],
    [
      "Rolle’s theorem",
      "If f continuous on [a,b], differentiable on (a,b), and f(a)=f(b), then f′(c)=0 for some c∈(a,b).",
      "Check all assumptions explicitly; endpoints are excluded for c.",
      "A zero slope does not imply a maximum/minimum in every case.",
      "f=x²−4x+3 on [1,3]: endpoints both 0; f′=2x−4=0 ⇒ c=2.",
      [
        [
          "f=x² on [−1,1]; Rolle point?",
          "c=0."
        ],
        [
          "Does f=|x| on [−1,1] satisfy Rolle hypotheses?",
          "No, not differentiable at 0."
        ],
        [
          "f=x on [0,1]; Rolle applies?",
          "No, endpoints unequal."
        ]
      ]
    ],
    [
      "Cauchy mean value theorem",
      "For f,g continuous on [a,b], differentiable in (a,b), some c satisfies (f(b)−f(a))g′(c)=(g(b)−g(a))f′(c).",
      "Ratio form requires nonzero denominator; taking g(x)=x gives ordinary MVT.",
      "MVT: f′(c)=[f(b)−f(a)]/(b−a).",
      "f=x², g=x on [1,3]: (9−1)=2·2c ⇒ c=2.",
      [
        [
          "Apply MVT to x² on [0,4].",
          "Derivative 2c=4 ⇒ c=2."
        ],
        [
          "f=x²,g=x³ on [1,2]. Find Cauchy c.",
          "3·3c²=7·2c ⇒ c=14/9."
        ],
        [
          "What two regularity assumptions are needed?",
          "Continuity on closed interval, differentiability inside."
        ]
      ]
    ],
    [
      "Taylor polynomial",
      "Taylor at a: Pₙ(x)=Σ from k=0 to n f⁽ᵏ⁾(a)(x−a)ᵏ/k!. Maclaurin uses a=0.",
      "Compute derivatives and evaluate at center. Stop at required degree.",
      "Know expansions: eˣ=1+x+x²/2+…, sin x=x−x³/6+…, cos x=1−x²/2+x⁴/24+…",
      "P₂ of eˣ at 0: 1+x+x²/2.",
      [
        [
          "P₃ of sin x at 0.",
          "x−x³/6."
        ],
        [
          "P₄ of cos x at 0.",
          "1−x²/2+x⁴/24."
        ],
        [
          "P₂ of x³ at a=1.",
          "1+3(x−1)+3(x−1)²."
        ]
      ]
    ],
    [
      "Taylor remainder",
      "Taylor approximation error Rₙ=f−Pₙ. Lagrange remainder Rₙ=f⁽ⁿ⁺¹⁾(ξ)(x−a)ⁿ⁺¹/(n+1)! with ξ between a and x, under required smoothness.",
      "Bound |Rₙ| by M|x−a|ⁿ⁺¹/(n+1)! when |f⁽ⁿ⁺¹⁾|≤M.",
      "Use valid bound for entire relevant interval, not just at center.",
      "e^0.1≈1+0.1+0.005=1.105, |R₂|≤e^0.1(0.1)³/6≈0.0001842.",
      [
        [
          "Bound sin(0.2)−P₁(0.2) using second derivative ≤1.",
          "≤0.2²/2=0.02."
        ],
        [
          "If M=4, n=2, |x−a|=0.1, error bound?",
          "4×0.001/6≈0.000667."
        ],
        [
          "Why must M bound the derivative over the whole interval?",
          "The intermediate ξ is unknown."
        ]
      ]
    ],
    [
      "Zeros and bisection",
      "Intermediate Value Theorem: a continuous function on [a,b] with opposite endpoint signs has a zero inside.",
      "Bisection midpoint m=(a+b)/2; keep half with opposite signs (if f(m)=0 stop).",
      "The bracket width halves each step. IVT guarantees existence, not necessarily uniqueness.",
      "f=x³−x−1: f(1)=−1, f(2)=5. m=1.5 gives 0.875; keep [1,1.5].",
      [
        [
          "Show x²−2 has a root in [1,2].",
          "Continuous; f(1)=−1,f(2)=2."
        ],
        [
          "Bisect that interval once.",
          "m=1.5; f(m)=0.25>0 ⇒ [1,1.5]."
        ],
        [
          "Does opposite sign prove exactly one root?",
          "No; only at least one, under continuity."
        ]
      ]
    ],
    [
      "Newton's method",
      "Newton iteration xₙ₊₁=xₙ−f(xₙ)/f′(xₙ) if derivative is nonzero.",
      "Choose starting point sensibly; convergence not guaranteed. Stop by desired tolerance or iteration count.",
      "Bisection guarantees bracket reduction given sign change and continuity, usually slower; secant approximates derivative.",
      "f=x²−2, x₀=1: x₁=1−(−1)/2=1.5; x₂=1.5−0.25/3=17/12≈1.4167.",
      [
        [
          "Newton for x²−9 from x₀=2, one step.",
          "2−(−5)/4=3.25."
        ],
        [
          "What if f′(xₙ)=0?",
          "Cannot apply step; change method/starting point."
        ],
        [
          "After 3 bisections of [0,8], bracket width?",
          "8/2³=1."
        ]
      ]
    ],
    [
      "Oral rehearsal",
      "State conditions and conclusions of Rolle, MVT, IVT and Taylor, not just formulas.",
      "Explain why a series test applies and distinguish sequence vs series.",
      "For written problems show short derivation; for oral say definition first, then example.",
      "Harmonic series diverges even though its terms tend to zero: necessary not sufficient.",
      [
        [
          "State Rolle’s conditions.",
          "Continuous on [a,b], differentiable inside, equal endpoints."
        ],
        [
          "Derivative of sin(x²)?",
          "2x cos(x²)."
        ],
        [
          "Σ(1/2)ⁿ from 0?",
          "2."
        ]
      ]
    ],
    [
      "Analysis mixed mock",
      "Choose worked problems from Morro's linked sections; cover the answer and time yourself.",
      "Check each theorem's assumptions and convergence-test conclusion.",
      "No new topics on mock day; note incorrect method and retry it.",
      "For lim (x²−1)/(x−1) at 1, factor first; result 2.",
      [
        [
          "lim n→∞ (2n+1)/(4n+3)",
          "1/2."
        ],
        [
          "Find P₂ of cos x at 0.",
          "1−x²/2."
        ],
        [
          "Derivative of (x²+1)³.",
          "6x(x²+1)²."
        ],
        [
          "Σ1/n² convergence?",
          "Convergent."
        ]
      ]
    ],
    [
      "Functions and graphs",
      "A function assigns exactly one output to each input in domain. Range is the set of actual outputs.",
      "Denominator cannot be zero; even root requires nonnegative radicand; real log requires positive argument.",
      "Graph y=f(x); x² has range [0,∞), 1/x excludes 0 from domain and range.",
      "f=√(x−1) ⇒ x≥1; domain [1,∞), range [0,∞).",
      [
        [
          "Domain of 1/(x−2).",
          "ℝ\\{2}."
        ],
        [
          "Domain of log(x+3).",
          "(−3,∞)."
        ],
        [
          "Range of x²−4.",
          "[−4,∞)."
        ]
      ]
    ],
    [
      "Slope and derivative intuition",
      "Secant slope=[f(b)−f(a)]/(b−a). Tangent slope is limit as b→a.",
      "For curve y=x², slope changes with x; f′(x) expresses slope function.",
      "Difference quotient with h≠0 simplifies first, then take h→0.",
      "At x=2, [(2+h)²−4]/h=4+h→4.",
      [
        [
          "Slope of line y=3x+1.",
          "3 everywhere."
        ],
        [
          "Derivative of x² at x=1.",
          "2."
        ],
        [
          "Secant slope for x² from 1 to 3.",
          "(9−1)/(3−1)=4."
        ]
      ]
    ]
  ],
  "c": [
    [
      "Algorithms and loops",
      "An algorithm is finite, ordered instructions to transform input into output.",
      "Variables hold values; conditions choose paths; loops repeat instructions. A trace table records values after each step.",
      "Use initialization, condition, update; check empty/small inputs.",
      "s=0; for x in [3,4,4,7], if x%2==0 add x. Trace s=0,4,8,8.",
      [
        [
          "Sum [2,3,6] with only even terms.",
          "8."
        ],
        [
          "How many iterations for x in [1,2,3]?",
          "3."
        ],
        [
          "What does x % 2 == 0 mean?",
          "Remainder on division by 2 is 0; x is even."
        ]
      ]
    ],
    [
      "Pseudocode and conditions",
      "Pseudocode describes logic in plain structured steps, independent of language.",
      "IF condition THEN action ELSE alternative; comparisons ==, <, >, etc. Assignment is not equality test.",
      "For maximum handle empty input; initialize max to first element, not zero for arbitrary negative numbers.",
      "max of [−5,−2,−8]: start −5; update to −2; keep −2.",
      [
        [
          "Write max of [4,1,7] trace.",
          "4,4,7."
        ],
        [
          "Count evens in [0,5,8,1].",
          "2."
        ],
        [
          "What should maximum algorithm do on empty list?",
          "Return explicit no-value/error rather than inventing a maximum."
        ]
      ]
    ],
    [
      "Loops and branches",
      "for loop repeats per item; while checks condition before each iteration.",
      "An if inside a loop can conditionally update count or sum. Initialize count to 0.",
      "Use correct boundaries; update while condition or risk infinite loop.",
      "Count values >10 in [9,11,10,20]: count sequence 0,1,1,2.",
      [
        [
          "Count x≥10 in [9,11,10,20].",
          "3."
        ],
        [
          "Sum 1 through 4 inclusive.",
          "10."
        ],
        [
          "What is printed by for i in range(3): print(i)?",
          "0,1,2."
        ]
      ]
    ],
    [
      "Flowcharts",
      "Oval=Start/End; parallelogram=input/output; rectangle=process; diamond=decision.",
      "Label decision arrows yes/no; return arrow to loop condition; include exit path.",
      "For linear search inspect elements one by one; stop on match or end.",
      "Read x→diamond x>0?→yes print positive, no print nonpositive→end.",
      [
        [
          "Draw logic to print even or odd.",
          "Start→read n→n%2=0?→even/odd→end."
        ],
        [
          "Where should the flowchart loop arrow return?",
          "To the decision that tests continuation."
        ],
        [
          "Search 5 in [2,5,8]: number of comparisons?",
          "2."
        ]
      ]
    ],
    [
      "Types and lists",
      "Common types: integer, float, boolean, string; list is ordered collection.",
      "Indices start at 0 in Python/EduBlocks. Append adds at end, remove(value) removes first match; indexing must be valid.",
      "Linked list nodes store value and link to next; unlike array, positional access follows links.",
      "L=[3,1]; append 4→[3,1,4]; L[1]=1; max=4.",
      [
        [
          "L=[8,2,6]; L[0], L[2]?",
          "8 and 6."
        ],
        [
          "Append 5 then remove 2 from [8,2,6].",
          "[8,6,5]."
        ],
        [
          "Which structure stores links between nodes?",
          "Linked list."
        ]
      ]
    ],
    [
      "Stacks",
      "LIFO: last in, first out. Push adds top; pop removes top; peek reads top without removing.",
      "Underflow occurs when popping empty stack; avoid it explicitly.",
      "Useful for undo, parentheses and function calls. Draw bottom to top.",
      "Push 4 then 7; pop returns 7; push 2; stack bottom→top [4,2].",
      [
        [
          "Push A,B,C; pop twice.",
          "C then B; A remains."
        ],
        [
          "Peek top of [1,3,9] (bottom→top).",
          "9; unchanged."
        ],
        [
          "Why useful for undo?",
          "Most recent action undone first."
        ]
      ]
    ],
    [
      "Queues",
      "FIFO: first in, first out. Enqueue at rear; dequeue from front.",
      "Front is next item to leave; empty dequeue is invalid.",
      "Useful for scheduling, waiting lines and breadth-first search.",
      "Enqueue 1,2,3; dequeue twice returns 1,2; enqueue 4; front→rear [3,4].",
      [
        [
          "Enqueue A,B,C; dequeue once.",
          "A; [B,C] remains."
        ],
        [
          "Next item in queue [7,2,9]?",
          "7."
        ],
        [
          "Stack vs queue retrieval?",
          "Stack newest first; queue oldest first."
        ]
      ]
    ],
    [
      "Visual programming",
      "Build blocks in execution order; assign variables, use loops and condition blocks.",
      "Inspect each loop’s start/end values. Test simple known inputs before longer ones.",
      "Use Python-style pseudocode as concept aid; submit in requested UniGe environment.",
      "s=0; repeat i=1,…,10: s=s+i; result 55.",
      [
        [
          "Sum 1…5.",
          "15."
        ],
        [
          "Count even numbers in 1…10.",
          "5 (2,4,6,8,10)."
        ],
        [
          "Modify loop to sum only even numbers 1…10.",
          "If i%2==0 then s+=i; result 30."
        ]
      ]
    ],
    [
      "CPU and memory",
      "CPU executes instructions; ALU performs operations, control unit directs them, registers hold immediate data.",
      "RAM is working memory; secondary storage retains files. Program counter (PC) tracks next instruction.",
      "Fetch→decode→execute; Von Neumann model typically stores instructions and data in memory.",
      "For ADD, CPU fetches instruction, decodes operation, reads operands and writes result.",
      [
        [
          "Which memory loses content on power off, RAM or SSD?",
          "RAM (typical volatile RAM)."
        ],
        [
          "ALU does what?",
          "Arithmetic and logic."
        ],
        [
          "What is PC?",
          "Register holding address of next instruction (in the basic model)."
        ]
      ]
    ],
    [
      "Assembly concepts",
      "Assembly represents machine instructions with mnemonics. Registers store working values; LOAD reads, STORE writes; ADD combines.",
      "Branch changes control flow. Track register values, memory and PC in a trace table.",
      "Exact instruction syntax and effects vary; use UniGe simulator for its actual ISA.",
      "Illustrative pseudoinstructions: LOAD R,5; ADD R,3; STORE R,M ⇒ R=8,M=8.",
      [
        [
          "LOAD R,4; ADD R,2. R?",
          "6, assuming literal operands."
        ],
        [
          "STORE R,M with R=9; M?",
          "9."
        ],
        [
          "What does a conditional branch do?",
          "Changes next instruction if its condition holds."
        ]
      ]
    ],
    [
      "Trees",
      "Tree is connected, acyclic graph; rooted tree has root, parent, child, leaf and depth.",
      "Binary tree has at most two children each. Preorder root-left-right; inorder left-root-right; postorder left-right-root.",
      "For n vertices in a tree, edges=n−1.",
      "Root A, left B, right C: pre A B C; in B A C; post B C A.",
      [
        [
          "A tree with 7 vertices has how many edges?",
          "6."
        ],
        [
          "Root 2, left 1, right 3. Inorder?",
          "1,2,3."
        ],
        [
          "What is leaf?",
          "Node with no children in a rooted tree."
        ]
      ]
    ],
    [
      "Graphs",
      "Graph G=(V,E) has vertices and edges; directed edges have orientation, undirected do not.",
      "Adjacency list records neighbors; matrix entry indicates edge between vertex pair.",
      "BFS uses queue, explores by distance; DFS uses stack/recursion. Track visited to avoid cycles.",
      "Undirected A—B—C: adjacency A:[B], B:[A,C], C:[B]. BFS from A visits A,B,C.",
      [
        [
          "For triangle A,B,C with all edges, degree of A?",
          "2."
        ],
        [
          "Which structure for BFS?",
          "Queue."
        ],
        [
          "For directed edge A→B, does B→A necessarily exist?",
          "No."
        ]
      ]
    ],
    [
      "Mixed programming practice",
      "For each task state input/output and invariant or trace; test normal, empty and edge cases.",
      "Choose stack vs queue, grammar derivation and assembly tracing by question type.",
      "When debugging, compare expected and observed output at each step.",
      "For reverse order of pushes, choose stack; for arrival order, queue.",
      [
        [
          "Find sum of even entries [6,7,8].",
          "14."
        ],
        [
          "Generate aaabbb with S→aSb | ε.",
          "S→aSb→aaSbb→aaaSbbb→aaabbb."
        ],
        [
          "LOAD R,7; ADD R,5; STORE R,M. M?",
          "12 in the illustrative model."
        ]
      ]
    ],
    [
      "Timed CS practice",
      "Use exam announcement and lecturer problems; follow prescribed time/allowed aids.",
      "Trace code step by step, derive strings, draw data structures and flowcharts.",
      "Mark errors by type; do not memorize examples without changing input.",
      "A queue [1,2] dequeue→1; enqueue 3 gives [2,3].",
      [
        [
          "Count numbers >2 in [2,3,5,0].",
          "2."
        ],
        [
          "Preorder tree root A children B,C.",
          "A,B,C."
        ],
        [
          "Does S→aSb | ε generate abb?",
          "No; matched a and b counts."
        ]
      ]
    ],
    [
      "Variables and types",
      "A variable is a named value; assignment x=3 stores 3. x=x+1 uses old value then replaces it.",
      "Integers whole numbers, float decimals, str text, bool True/False. Type affects operations.",
      "Python syntax is a practice aid; learn logic independently of language.",
      "x=3; y=4; x=x+y ⇒ x=7, y=4; both integers.",
      [
        [
          "x=5; x=x−2; x?",
          "3."
        ],
        [
          "Type of '7' versus 7?",
          "String vs integer."
        ],
        [
          "a=2,b=3; a=a*b; a?",
          "6."
        ]
      ]
    ],
    [
      "If/else conditions",
      "A comparison returns true or false. == equality, != inequality, % remainder.",
      "if executes when condition true, else otherwise; elif checks alternative condition.",
      "AND requires both true; OR at least one; NOT reverses truth.",
      "x=4: x%2==0 true ⇒ print even.",
      [
        [
          "x=3: x%2==0?",
          "False."
        ],
        [
          "x=0: x%2==0?",
          "True."
        ],
        [
          "x=−2: classify positive/negative/zero.",
          "Negative."
        ]
      ]
    ],
    [
      "For loops and trace",
      "for x in list iterates in order. range(n) gives 0 to n−1.",
      "Initialize accumulator before loop; update inside; test condition per iteration.",
      "Trace table with x, condition, s after iteration; do not skip repeated values.",
      "s=0; x=3,4,4,7 and add if even ⇒ 0,4,8,8.",
      [
        [
          "Trace sum over [1,2,3].",
          "1,3,6."
        ],
        [
          "Count odd entries [2,3,5,6].",
          "2."
        ],
        [
          "How many iterations range(5)?",
          "5; 0 through 4."
        ]
      ]
    ],
    [
      "Formal grammars",
      "Terminals are actual output symbols; nonterminals are placeholders; start symbol usually S.",
      "Production rules replace a nonterminal. ε denotes empty string, not a literal character.",
      "S→aSb | ε adds one a at left and b at right, producing aⁿbⁿ.",
      "S→aSb→aaSbb→aabb.",
      [
        [
          "Generate ab.",
          "S→aSb→ab."
        ],
        [
          "Generate aaabbb.",
          "S→aSb→aaSbb→aaaSbbb→aaabbb."
        ],
        [
          "Can aab be generated?",
          "No; each expansion adds exactly one a and one b."
        ]
      ]
    ]
  ],
  "d": [
    [
      "Number bases",
      "Decimal uses powers of 10; binary 0/1 uses powers of 2; hexadecimal 0–9,A–F uses powers of 16.",
      "Binary→decimal sum weights of 1 bits, rightmost weight 1. Decimal→binary repeatedly divide by 2, read remainders bottom up.",
      "Binary→hex group four bits from right, pad left with zeros; hex digit 0–F maps to 4 bits.",
      "110101₂=32+16+4+1=53₁₀. Pad 0011 0101 = 35₁₆.",
      [
        [
          "Convert 13₁₀ to binary and hex.",
          "1101₂, D₁₆."
        ],
        [
          "Convert 101101₂ to decimal.",
          "32+8+4+1=45."
        ],
        [
          "Convert 255 to binary and hex.",
          "11111111₂, FF₁₆."
        ]
      ]
    ],
    [
      "Logic gates and truth tables",
      "AND=1 only if all inputs 1; OR=1 if at least one 1; NOT flips; XOR=1 for unequal inputs.",
      "Write truth table for n inputs with 2ⁿ rows. For A,B order 00,01,10,11.",
      "NAND/NOR are inverted AND/OR. Evaluate parentheses first.",
      "A AND B: 0,0,0,1. A XOR B: 0,1,1,0.",
      [
        [
          "A OR B for 00,01,10,11.",
          "0,1,1,1."
        ],
        [
          "A=1,B=0,C=1: (A AND B) OR C?",
          "1."
        ],
        [
          "NOT(A OR B) when A=0,B=0?",
          "1."
        ]
      ]
    ],
    [
      "Boolean identities",
      "OR denoted +; AND dot or juxtaposition; NOT ¬ or overbar.",
      "Identity A+0=A, A·1=A; complement A+¬A=1, A·¬A=0; idempotent A+A=A.",
      "Absorption A+AB=A, A(A+B)=A; De Morgan ¬(AB)=¬A+¬B, ¬(A+B)=¬A¬B.",
      "A+AB=A(1+B)=A.",
      [
        [
          "Simplify A(A+B).",
          "A."
        ],
        [
          "Rewrite ¬(A+B).",
          "¬A·¬B."
        ],
        [
          "Simplify A+¬A B.",
          "A+B (distribute or truth table)."
        ]
      ]
    ],
    [
      "SOP and POS",
      "Minterm AND term is 1 on one input combination. Canonical SOP = OR of minterms where F=1.",
      "Maxterm OR term is 0 on one combination. Canonical POS = AND of maxterms where F=0.",
      "For minterm bit 0 means complemented variable; maxterm bit 0 means uncomplemented variable.",
      "F=1 for AB=01,10,11: SOP ¬AB+A¬B+AB; only zero 00 so POS=(A+B); simplifies A+B.",
      [
        [
          "F=1 only at 11. SOP?",
          "AB."
        ],
        [
          "F=0 only at 11. POS?",
          "(¬A+¬B)."
        ],
        [
          "F=1 at 01,10. Simplified function?",
          "XOR: ¬AB+A¬B."
        ]
      ]
    ],
    [
      "Karnaugh maps",
      "Place minterms in Gray-code order (00,01,11,10 for 2-bit axes). Adjacent cells differ by one variable.",
      "Group 1s in rectangular powers of 2 (1,2,4,8...), including wrap-around; groups can overlap.",
      "Make largest groups possible; keep variables constant within each group. Cover all required 1s.",
      "F(A,B,C)=Σm(1,3,5,7) (A MSB, C LSB): all have C=1 ⇒ F=C.",
      [
        [
          "Simplify F(A,B)=Σm(0,1).",
          "¬A."
        ],
        [
          "Simplify F(A,B,C)=Σm(0,2,4,6).",
          "¬C."
        ],
        [
          "Can a group have 3 cells?",
          "No; sizes powers of 2."
        ]
      ]
    ],
    [
      "Don't-care conditions",
      "A don't-care X can be chosen as 0 or 1 to simplify an expression.",
      "Include X only when enlarging a useful group; never required to cover every X.",
      "Do not include a required 0 in a group for SOP.",
      "F=Σm(1,3,7), d=Σm(5): group 1,3,5,7 ⇒ F=C.",
      [
        [
          "F(A,B)=Σm(1), d=Σm(3). Simplify.",
          "B, grouping 01 and 11."
        ],
        [
          "Must all X be covered?",
          "No."
        ],
        [
          "Can X alone force F=1 on a specified 0?",
          "No: specified zeros must remain 0."
        ]
      ]
    ],
    [
      "Decoder and multiplexer",
      "Decoder with n input bits activates one of 2ⁿ output lines (ideal active-high).",
      "Multiplexer selects one data input according to select bits. 2:1 MUX F=¬S I₀+S I₁.",
      "Use decoder outputs as minterms to implement functions with OR.",
      "F=A?B:C has select A, I₀=C, I₁=B: F=¬AC+AB.",
      [
        [
          "2:1 MUX S=0,I₀=1,I₁=0. Output?",
          "1."
        ],
        [
          "How many outputs from ideal 3-to-8 decoder?",
          "8."
        ],
        [
          "4:1 MUX requires how many select bits?",
          "2."
        ]
      ]
    ],
    [
      "Signed arithmetic and overflow",
      "n-bit unsigned: 0 to 2ⁿ−1. Two’s complement signed: −2ⁿ⁻¹ to 2ⁿ⁻¹−1.",
      "To negate invert bits then add 1. Leading bit has negative weight in two’s complement.",
      "Carry out concerns unsigned addition; signed overflow occurs when same-sign operands yield opposite-sign result.",
      "0111+0011=1010 in 4 bits, carry=0; signed 7+3 exceeds +7, overflow=1; interpreted as −6.",
      [
        [
          "4-bit representation of −3.",
          "Invert 0011→1100, +1=1101."
        ],
        [
          "4-bit signed range?",
          "−8 to +7."
        ],
        [
          "1111+0001: stored result, carry, signed overflow?",
          "0000, carry=1, overflow=0 (−1+1=0)."
        ]
      ]
    ],
    [
      "Latches and D flip-flops",
      "Latch is level-sensitive; flip-flop captures on clock edge. Both store one bit.",
      "D flip-flop Q(next)=D sampled at active edge. Between edges previous value holds.",
      "SR latch has set/reset; avoid invalid simultaneous assertion in basic implementation (check active level).",
      "Rising-edge D values 0,1,0 ⇒ Q=0,1,0 after each edge.",
      [
        [
          "Initial Q=0; D=1 at rising edge. Q?",
          "1."
        ],
        [
          "D changes between rising edges. Does edge-triggered Q immediately change?",
          "No."
        ],
        [
          "Difference latch vs D flip-flop?",
          "Level-sensitive vs edge-triggered."
        ]
      ]
    ],
    [
      "JK and T flip-flops",
      "JK: J,K=00 hold; 01 reset; 10 set; 11 toggle. Q⁺=J¬Q+¬K Q.",
      "T: T=0 hold; T=1 toggle; Q⁺=Q XOR T.",
      "Trace next state at each active edge using old Q.",
      "Q₀=0; JK=11 for four edges ⇒ 1,0,1,0.",
      [
        [
          "Q=1,J=0,K=1. Q⁺?",
          "0."
        ],
        [
          "Q=0,J=1,K=0. Q⁺?",
          "1."
        ],
        [
          "Q=0,T sequence 1,0,1,1. States?",
          "1,1,0,1."
        ]
      ]
    ],
    [
      "Registers and counters",
      "Register stores a multi-bit word; shift register moves bits one position per clock.",
      "Counter cycles through states; synchronous counter uses common clock, ripple counter propagates clock.",
      "n bits can represent 2ⁿ states; reset establishes known starting state.",
      "2-bit up-counter: 00→01→10→11→00. LSB toggles each edge; MSB toggles when old LSB=1.",
      [
        [
          "3-bit modulo-8 up-counter after 111?",
          "000."
        ],
        [
          "4-bit register stores how many bits?",
          "4."
        ],
        [
          "For 2-bit up-counter from 01, next two states?",
          "10 then 11."
        ]
      ]
    ],
    [
      "Timing: setup and hold",
      "Clock-to-Q delay tCQ: clock edge to output. Setup time: required stability before capture edge; hold time: after edge.",
      "Simplified min clock period T≥tCQ,max+tlogic,max+tsetup (ignore skew unless given). fmax=1/T.",
      "Hold checks minimum path delay; with no skew tCQ,min+tlogic,min≥thold. Slowing clock alone does not fix a hold violation.",
      "2ns+6ns+2ns=10ns ⇒ fmax=1/(10×10⁻⁹)=100MHz.",
      [
        [
          "tCQ=1ns, logic=5ns, setup=2ns; Tmin?",
          "8ns."
        ],
        [
          "fmax for Tmin=20ns?",
          "50MHz."
        ],
        [
          "Minimum path 1ns with hold 2ns (no skew). Pass?",
          "No; hold violation."
        ]
      ]
    ],
    [
      "Moore FSM",
      "Finite state machine stores current state, reads input, computes next state. Moore output depends only on current state.",
      "Draw state circles with output, arrows with input. Reset to initial state.",
      "For detecting consecutive 1s with overlap: states S0 (none), S1 (one), S2 (at least two); S2 output 1.",
      "Input 0 sends every state to S0; input 1 sends S0→S1→S2→S2. Output 1 in S2.",
      [
        [
          "How many states in this Moore detector?",
          "3."
        ],
        [
          "Starting S0, inputs 1,1,0: post-edge outputs?",
          "0,1,0."
        ],
        [
          "Does output depend directly on input?",
          "No, only current state."
        ]
      ]
    ],
    [
      "Mealy FSM",
      "Mealy output depends on current state AND input. Label arrows input/output.",
      "Consecutive 1 detector with overlap needs S0 (previous not 1), S1 (previous 1).",
      "S0: 0/0→S0,1/0→S1. S1: 0/0→S0,1/1→S1.",
      "Input 1,1,1,0 from S0 produces outputs 0,1,1,0.",
      [
        [
          "How many states in this Mealy detector?",
          "2."
        ],
        [
          "Input 1,0,1,1 from S0, outputs?",
          "0,0,0,1."
        ],
        [
          "Moore vs Mealy output dependence?",
          "Moore state only; Mealy state and input."
        ]
      ]
    ],
    [
      "State encoding and next-state logic",
      "For N states use at least ceil(log₂ N) binary state bits. Assign distinct bit codes.",
      "Build transition table current-state bits + input → next-state bits + output.",
      "For D flip-flops Dᵢ equals required next-state bit. Derive each Boolean function from truth table/K-map; handle unused states.",
      "2-bit up-counter: D₀=¬Q₀, D₁=Q₁ XOR Q₀ (old state).",
      [
        [
          "Number of bits for 3 states?",
          "2."
        ],
        [
          "Next Q=10: what D₁,D₀ values?",
          "1,0."
        ],
        [
          "Unused code for states 00,01,10?",
          "11; specify safe next state or don't-care only if justified."
        ]
      ]
    ],
    [
      "Digital mock checklist",
      "Official 14 Dec mock specifies 120 minutes, paper notes permitted, no electronics. Confirm actual exam rules separately.",
      "For each exercise draw truth/state tables first, then simplify; check bit width and signs.",
      "After solving, open official solutions and log conceptual versus calculation mistakes.",
      "Example: 4-bit 7+3 has signed overflow, whereas −1+1 has carry out but no signed overflow.",
      [
        [
          "Convert 1110₂ to unsigned and signed 4-bit.",
          "14 unsigned; −2 signed."
        ],
        [
          "Simplify A+AB.",
          "A."
        ],
        [
          "Tmin=5ns, fmax?",
          "200MHz."
        ]
      ]
    ],
    [
      "Binary addition",
      "Rules: 0+0=0, 0+1=1, 1+1=10₂ (write 0 carry 1), 1+1+1=11₂.",
      "Add right to left; include incoming carry. In fixed n bits retain n low bits and report carry.",
      "Do not confuse carry with signed overflow (studied later).",
      "0101+0011=1000 (5+3=8), carry=0.",
      [
        [
          "0011+0001.",
          "0100; carry 0."
        ],
        [
          "0111+0011.",
          "1010; carry 0."
        ],
        [
          "1111+0001.",
          "0000 with carry 1 (full result 10000)."
        ]
      ]
    ]
  ],
  "t": [
    [
      "Number sets and logic",
      "ℕ natural; ℤ integers; ℚ rational; irrationals ∈ℝ but not ℚ. Integers are rational.",
      "If P then Q (P⇒Q) is false only when P true and Q false. Converse Q⇒P is not equivalent.",
      "AND true when both true, OR when either or both true; NOT reverses.",
      "If all cats are mammals, it does not follow that all mammals are cats.",
      [
        [
          "Classify −5, 1/3, √2.",
          "−5 integer/rational; 1/3 rational; √2 irrational."
        ],
        [
          "P=true,Q=false. P⇒Q?",
          "False."
        ],
        [
          "All A are B; some B are C. Does some A have to be C?",
          "No; B can include C outside A."
        ]
      ]
    ],
    [
      "IT fundamentals",
      "CPU executes instructions, RAM is temporary working memory, storage retains files; operating system manages hardware and applications.",
      "Bit = 0 or 1; byte = 8 bits. 1 KB generally 1000 bytes, 1 KiB=1024 bytes.",
      "Network transmits data; internet is global interconnected networks, web is a service using it.",
      "16 bits=2 bytes; 1010₂=10₁₀.",
      [
        [
          "64 bits = how many bytes?",
          "8."
        ],
        [
          "Distinguish OS and app.",
          "OS manages resources; app performs user task."
        ],
        [
          "110101₂ to decimal and hex.",
          "53₁₀, 35₁₆."
        ]
      ]
    ],
    [
      "Powers, logs and algebra",
      "aᵐaⁿ=aᵐ⁺ⁿ; (aᵐ)ⁿ=aᵐⁿ; a⁻ⁿ=1/aⁿ for a≠0.",
      "logₐ b=c iff aᶜ=b for a>0,a≠1,b>0. log product=sum of logs.",
      "Factor quadratics or use x=(−b±√(b²−4ac))/(2a).",
      "2^(x+1)=32=2⁵ ⇒ x+1=5 ⇒ x=4.",
      [
        [
          "Solve 3ˣ=81.",
          "x=4."
        ],
        [
          "log₁₀ 1000?",
          "3."
        ],
        [
          "Solve x²−5x+6=0.",
          "(x−2)(x−3)=0 ⇒ x=2,3."
        ]
      ]
    ],
    [
      "Geometry and trigonometry",
      "Triangle angles sum 180°. Right triangle: a²+b²=c² (hypotenuse c). Area=base×height/2.",
      "sin=opposite/hypotenuse, cos=adjacent/hypotenuse, tan=opposite/adjacent.",
      "Recall sin30°=1/2, cos60°=1/2, tan45°=1. Circle area πr², circumference 2πr.",
      "Legs 6,8 ⇒ c=√(36+64)=10.",
      [
        [
          "Right triangle legs 5,12: hypotenuse?",
          "13."
        ],
        [
          "Area of triangle base 8,height 3.",
          "12."
        ],
        [
          "sin60°, cos30°?",
          "Both √3/2."
        ]
      ]
    ],
    [
      "Reasoning and English",
      "Identify pattern rule (difference, ratio, alternation) before extending it.",
      "Syllogism: draw sets to test whether conclusion necessarily follows; avoid assuming all B are A from all A are B.",
      "For reading, identify main idea, evidence, and inference; distinguish 'stated' from 'might be true'.",
      "2,6,18,54 → multiply by 3 ⇒ 162.",
      [
        [
          "3,7,11,15, next?",
          "19."
        ],
        [
          "All A are B, all B are C: all A are C?",
          "Yes."
        ],
        [
          "Text: 'The lab accepts submissions until Friday.' Are Saturday submissions accepted?",
          "Not according to the stated deadline."
        ]
      ]
    ],
    [
      "Mixed ATHENA practice",
      "Use official test scope as authority; this is unofficial practice. Attempt all questions without answers.",
      "Allocate time to algebra, IT, geometry and reasoning; write steps even for MCQ.",
      "Afterward classify errors, redo weak questions, and revisit official scope.",
      "Solve 5x=20 ⇒ x=4.",
      [
        [
          "2⁶ in decimal?",
          "64."
        ],
        [
          "10111₂ in decimal?",
          "23."
        ],
        [
          "Hex A represents what decimal?",
          "10."
        ],
        [
          "Solve 2x−3=7.",
          "5."
        ],
        [
          "Area of circle radius 3?",
          "9π."
        ],
        [
          "2,4,8,16, next?",
          "32."
        ],
        [
          "If all A are B and x∈A, is x∈B?",
          "Yes."
        ],
        [
          "1 byte in bits?",
          "8."
        ],
        [
          "sin45°?",
          "√2/2."
        ],
        [
          "log₂ 16?",
          "4."
        ]
      ]
    ]
  ],
  "e": [
    [
      "Information processing",
      "Information represents meaningful data. Digital data are encoded in bits; representation depends on format.",
      "Hardware physical components; software instructions; input → processing → output, with storage.",
      "CPU, memory, I/O and storage cooperate; distinguish data representation from program operations.",
      "Typing a key: input device sends code; software interprets; display outputs character.",
      [
        [
          "Name two input and output devices.",
          "Input keyboard/mouse; output display/speaker."
        ],
        [
          "What does RAM provide?",
          "Working memory for active instructions/data."
        ],
        [
          "8 bits can encode how many distinct patterns?",
          "256."
        ]
      ]
    ],
    [
      "Systems and control",
      "System converts input into output. Open-loop output is not measured to alter control action.",
      "Closed-loop feedback compares measured output to reference; controller acts on error.",
      "Block diagram: reference → controller → plant → output; sensor feeds output back to comparator.",
      "Thermostat compares desired temperature with measured one, controls heater (closed loop).",
      [
        [
          "Timer-only toaster: open or closed loop?",
          "Open loop, if no toast-output feedback."
        ],
        [
          "Thermostat: feedback measurement?",
          "Room temperature."
        ],
        [
          "Define error for negative feedback.",
          "Reference minus measured output."
        ]
      ]
    ],
    [
      "Telecommunications",
      "Communication chain: source → transmitter → channel → receiver → destination. Noise may affect signal.",
      "Sampling takes measurements at discrete times; ideal bandlimited sampling rate must exceed twice highest signal frequency for faithful reconstruction.",
      "Modulation encodes information onto a carrier. Wired/wireless channels carry signals; network protocols specify exchange rules.",
      "A microphone signal sampled, encoded, modulated/transmitted and decoded at receiver.",
      [
        [
          "Name three parts of communication system.",
          "Transmitter, channel, receiver."
        ],
        [
          "For ≤4kHz bandlimited signal, sampling rate?",
          "Above 8kHz under ideal Nyquist assumptions."
        ],
        [
          "What is modulation?",
          "Vary a carrier property to encode information."
        ]
      ]
    ]
  ]
};
