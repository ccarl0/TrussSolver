[🇮🇹 Italiano](README.md) · **🇬🇧 English**

# 16 · Settlement at F and internal roller at C

Choose **Models → Exam 16** or **Open** and load [modello.json](modello.json). The model is the sheet **a2302b.199** of *Esercizi vari su PLV 2009-2026*, with the letters, loads and redundant unknown of the solution: every number below is the published one.

![Frame with an imposed settlement at F, an internal roller at C and a rotational spring at I](schema.svg)

## 1. How it is entered in the editor

- Supports: a pinned support at F with the imposed vertical settlement $v_F=7\delta=7b^3F/EJ$ (`uy: 7`), a vertical roller at G, a pinned support at J.
- Internal roller at C: member CB has at C a hinge and a horizontal sliding. Rotational spring $k_{IJ}=5EJ/b$ between member IJ and node I.
- Hinges at A on members FA and GA, at H on members HG and EH, at C on member DC, at J on member IJ.
- Loads: $H_D=-4F$, $W_E=-3W$, $q_{CB}=2q$ and the curvature $\theta_{HG}=9bF/EJ$.
- Unknown of the solution: $X=V_G$.

## 2. The virtual work table

In the **Virtual work** tab the table lists each member read from both ends. This table adds the two rows and the springs, imposed strains and settlements.

| Contribution | $\delta_o$ in $Fb^3/EJ$ | $f$ in $b^3/EJ$ |
| --- | ---: | ---: |
| GA | 0 | 1/12 |
| HG | 0 | 1/12 |
| EH | 0 | 1/12 |
| IE | 2 | 1/4 |
| IJ | 1/2 | 1/12 |
| HG, curvature | 9/4 | 0 |
| IJ, spring | 3/10 | 1/20 |
| VF, settlement | 7/2 | 0 |
| **Total** | **171/20** | **19/30** |

$$
X=V_{G}=-\frac{27}{2}F.
$$

## 3. Results to compare

| Member | $N/F$ | $M(0)/(Fb)$ | $M(L)/(Fb)$ |
| --- | ---: | ---: | ---: |
| AB | −1 | −2 | −2 |
| CB | 0 | 0 | 2 |
| DC | 0 | −6 | 0 |
| ED | 3 | −2 | −6 |
| FA | −31/4 | 0 | −2 |
| GA | −2 | −27/4 | 0 |
| HG | −2 | 0 | −27/4 |
| EH | −2 | 27/4 | 0 |
| IE | −15/4 | 15/4 | 7/4 |
| IJ | −2 | −15/4 | 0 |

![Final diagrams of axial force, shear force and bending moment](diagrammi.svg)

## 4. Section check

The **Cross-section** tab reads the internal forces in section D of beam ED, with the lower edge on the dashed side: with $b=930$ mm and $F=440$ N they are $N=1,320$ N, $T=−1760.0$ N and $M=−2,455,200$ N·mm. These are the values of the solution:

| Quantity | Value |
| --- | ---: |
| $A$ | 972 mm² |
| $y_g$ | 31.31 mm |
| $J_u$ | 321,252 mm⁴ |
| $S^*$ at the point at $y=10$ mm | 5,196 mm³ |
| $\sigma_m$ | −238.0 N/mm² |
| $\sigma_c$, $\tau_c$ at point * | −161.5 and 2.372 N/mm² |
| von Mises at point * | 161.6 N/mm² |

[Tutorial index](../README.en.md)
