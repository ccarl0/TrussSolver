[🇮🇹 Italiano](README.md) · **🇬🇧 English**

# 13 · Imposed settlement and inclined member

Choose **Models → Exam 13** or **Open** and load [modello.json](modello.json). The model is the sheet **a1603a.094** of *Esercizi vari su PLV 2009-2026*, with the letters, loads and redundant unknown of the solution: every number below is the published one.

![Frame with an imposed settlement at I, an internal roller at F and the inclined member FE](schema.svg)

## 1. How it is entered in the editor

- Supports: a vertical roller at G, a roller against the wall at H, a pinned support at I with the imposed vertical settlement $v_I=8\delta=8b^3F/EJ$, that is `uy: 8`.
- Hinge at B on member BC. The inclined member FE, $\sqrt5\,b$ long, has an internal roller at F: a hinge and a horizontal sliding.
- Loads: $V_A=-6F$, $W_H=-4W$, $p_{BC}=3q$ horizontal to the right and the curvature $\theta_{GH}=bF/EJ$.
- Unknown of the solution: $X=H_I$, a force: the virtual work table is in $Fb^3/EJ$.

## 2. The virtual work table

In the **Virtual work** tab the table lists each member read from both ends. This table adds the two rows and the springs, imposed strains and settlements.

| Contribution | $\delta_o$ in $Fb^3/EJ$ | $f$ in $b^3/EJ$ |
| --- | ---: | ---: |
| GH | 41/12 | 1/6 |
| HF | 0 | 1/12 |
| FI | −7/12 | 1/6 |
| GH, curvature | −1/2 | 0 |
| VI, settlement | −2 | 0 |
| **Total** | **1/3** | **5/12** |

$$
X=H_{I}=-\frac{4}{5}F.
$$

## 3. Results to compare

| Member | $N/F$ | $M(0)/(Fb)$ | $M(L)/(Fb)$ |
| --- | ---: | ---: | ---: |
| AB | 0 | 0 | −12 |
| BC | 3/4 | 0 | 3/2 |
| CD | 0 | 3/2 | 0 |
| DE | 0 | 0 | −3/2 |
| FE | −3√5/20 | 0 | 3/2 |
| BG | −21/4 | −12 | −9 |
| GH | −3 | −9 | −107/20 |
| HF | −73/40 | −27/20 | −43/20 |
| FI | −4/5 | −43/20 | 0 |

![Final diagrams of axial force, shear force and bending moment](diagrammi.svg)

## 4. Section check

The **Cross-section** tab reads the internal forces in section B of beam AB, with the lower edge on the dashed side: with $b=440$ mm and $F=560$ N they are $N=0$ N, $T=−3360$ N and $M=−2,956,800$ N·mm. These are the values of the solution:

| Quantity | Value |
| --- | ---: |
| $A$ | 1,044 mm² |
| $y_g$ | 25.73 mm |
| $J_u$ | 366,752 mm⁴ |
| $S^*$ at the point at $y=7$ mm | 6,777 mm³ |
| $\sigma_m$ | 236.0 N/mm² |
| $\sigma_c$, $\tau_c$ at point * | −151.0 and 5.174 N/mm² |
| von Mises at point * | 151.3 N/mm² |

[Tutorial index](../README.en.md)
