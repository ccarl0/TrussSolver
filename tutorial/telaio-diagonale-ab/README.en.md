[🇮🇹 Italiano](README.md) · **🇬🇧 English**

# Frame with diagonal AB and spring at I

Choose **Models → Frame with diagonal AB and rotational spring at I** or **Open** and load [modello.json](modello.json). The model is the sheet **a2001a.148** of *Esercizi vari su PLV 2009-2026*, with the letters, loads and redundant unknown of the solution: every number below is the published one.

![Frame with the diagonal AB, a slider at D, a rotational spring and a slider between I and G](schema.svg)

## 1. How it is entered in the editor

- Supports: a pinned support at H, vertical rollers at C, at I and at E.
- The diagonal AB, $\sqrt5\,b$ long, is hinged at A and has at B an internal roller that slides vertically: it transmits a horizontal force only.
- Slider at D on member CD, sliding across the member. Hinges at A on member AC, at F on member AF, at H on member HF, at E on members DE and GE.
- Rotational spring $k_{IG}=EJ/b$ at I and a slider at G that slides along member IG.
- Loads: $H_A=-F$, $W_D=-W$, $q_{DE}=-q$ and the curvature $\theta_{FI}=-bF/EJ$.
- Unknown of the solution: $X=W_{FI}$.

## 2. The virtual work table

In the **Virtual work** tab the table lists each member read from both ends. This table adds the two rows and the springs, imposed strains and settlements.

| Contribution | $\delta_o$ in $Fb^2/EJ$ | $f$ in $b/EJ$ |
| --- | ---: | ---: |
| HF | 0 | 1/3 |
| FI | 7/3 | 26/3 |
| IG | 1 | 3 |
| FI, curvature | 4 | 0 |
| IG, spring | 3 | 9 |
| **Total** | **31/3** | **21** |

$$
X=W_{FI}=-\frac{31}{63}Fb.
$$

## 3. Results to compare

| Member | $N/F$ | $M(0)/(Fb)$ | $M(L)/(Fb)$ |
| --- | ---: | ---: | ---: |
| AB | 2√5/5 | −1 | 0 |
| AC | −1 | 0 | 1/2 |
| CD | −1 | 1/2 | 1/2 |
| DE | 0 | 1/2 | 0 |
| AF | −1/2 | 1 | 0 |
| DB | 0 | 1 | 0 |
| GE | 10/21 | 0 | 0 |
| HF | −1 | 0 | 31/63 |
| FI | 0 | 31/63 | 10/21 |
| IG | 0 | 10/21 | 0 |

![Final diagrams of axial force, shear force and bending moment](diagrammi.svg)

## 4. Section check

The **Cross-section** tab reads the internal forces in section D of beam DB, with the lower edge on the dashed side: with $b=930$ mm and $F=3570$ N they are $N=0$ N, $T=−3570.0$ N and $M=3,320,100$ N·mm. These are the values of the solution:

| Quantity | Value |
| --- | ---: |
| $A$ | 1,190 mm² |
| $y_g$ | 24.42 mm |
| $J_u$ | 572,929 mm⁴ |
| $S^*$ at the point at $y=49$ mm | 9,755 mm³ |
| $\sigma_m$ | −229.4 N/mm² |
| $\sigma_c$, $\tau_c$ at point * | −142.5 and 8.683 N/mm² |
| von Mises at point * | 143.2 N/mm² |

[Tutorial index](../README.en.md)
