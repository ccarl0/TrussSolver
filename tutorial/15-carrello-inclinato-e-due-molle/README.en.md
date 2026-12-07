[🇮🇹 Italiano](README.md) · **🇬🇧 English**

# 15 · Inclined roller at H and two springs

Choose **Models → Exam 15** or **Open** and load [modello.json](modello.json). The model is the sheet **a2204a.040** of *Esercizi vari su PLV 2009-2026*, with the letters, loads and redundant unknown of the solution: every number below is the published one.

![Frame with a roller on an inclined plane at H, springs at C and at F, bars BD and EA](schema.svg)

## 1. How it is entered in the editor

- Supports: a horizontal roller at B, a vertical roller at C with the spring $k_C=4EJ/b^3$, a horizontal roller at F with the spring $k_F=4EJ/b^3$, a roller on the 1:1 inclined plane at H (`roller`, `dx: 1, dy: 1`).
- BD and EA are **Bars**. Hinges at B on member AB, at D on member CD, at E on members FE and EC, at G on members FG and GH.
- Loads: $H_E=-F$, $V_D=-4F$, $p_{AB}=-q$ horizontal to the left and the curvature $\theta_{FE}=-bF/EJ$.
- Unknown of the solution: $X=H_B$, a force: the virtual work table is in $Fb^3/EJ$.

## 2. The virtual work table

In the **Virtual work** tab the table lists each member read from both ends. This table adds the two rows and the springs, imposed strains and settlements.

| Contribution | $\delta_o$ in $Fb^3/EJ$ | $f$ in $b^3/EJ$ |
| --- | ---: | ---: |
| AB | 10/3 | 8/3 |
| FG | −9 | 9 |
| GH | −1/3 | 1/3 |
| FE | −6 | 6 |
| HA | 2 | 14/3 |
| FE, curvature | −3 | 0 |
| VC, spring | −5/4 | 1/4 |
| **Total** | **−57/4** | **275/12** |

$$
X=H_{B}=\frac{171}{275}F.
$$

## 3. Results to compare

| Member | $N/F$ | $M(0)/(Fb)$ | $M(L)/(Fb)$ |
| --- | ---: | ---: | ---: |
| AB | 0 | 892/275 | 0 |
| CD | 2 | 4 | 0 |
| DB | 2 | 0 | 0 |
| EA | −669/275 | 0 | 0 |
| FG | 394/275 | 312/275 | 0 |
| GH | 394/275 | 0 | −104/275 |
| FE | −104/275 | −312/275 | 0 |
| HA | 0 | −104/275 | 892/275 |
| EC | −104/275 | 0 | 4 |

![Final diagrams of axial force, shear force and bending moment](diagrammi.svg)

## 4. Section check

The **Cross-section** tab reads the internal forces in section C of beam CD, with the lower edge on the dashed side: with $b=280$ mm and $F=3030$ N they are $N=6,060$ N, $T=−12120$ N and $M=3,393,600$ N·mm. These are the values of the solution:

| Quantity | Value |
| --- | ---: |
| $A$ | 1,736 mm² |
| $y_g$ | 35.68 mm |
| $J_u$ | 616,553 mm⁴ |
| $S^*$ at the point at $y=15$ mm | 11,540 mm³ |
| $\sigma_m$ | 199.9 N/mm² |
| $\sigma_c$, $\tau_c$ at point * | 117.3 and 16.20 N/mm² |
| von Mises at point * | 120.6 N/mm² |

[Tutorial index](../README.en.md)
