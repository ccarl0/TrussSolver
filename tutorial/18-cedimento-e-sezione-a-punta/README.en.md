[🇮🇹 Italiano](README.md) · **🇬🇧 English**

# 18 · Settlement at G, sliders and pointed section

Choose **Models → Exam 18** or **Open** and load [modello.json](modello.json). The model is the sheet **a2506b.041** of *Esercizi vari su PLV 2009-2026*, with the letters, loads and redundant unknown of the solution: every number below is the published one.

![Frame with a settlement at G, sliders at D, E and H, springs at F and at H](schema.svg)

## 1. How it is entered in the editor

- Supports: a vertical roller at A, horizontal rollers at C and at I, a horizontal roller with the spring $k_F=4EJ/b^3$ at F, a vertical roller at G with the imposed settlement $v_G=-\delta$ (`uy: -1`).
- Sliders that slide along the member: at D on member GD, at E on member EC, at H on member HI. Rotational spring $k_{HG}=4EJ/b$ between member GH and node H.
- Hinges at A on members AB and DA, at F on members DF and HF, at G on members GD and GH, at I on members IE and HI.
- Loads: $V_I=4F$, $V_F=-F$, $V_C=-F$, $p_{DA}=-q$, $\varepsilon_{GH}=-b^2F/EJ$ and $\theta_{GD}=-bF/EJ$.
- The section of beam DA has a pointed bottom: the profile starts from zero width, `[[0, 0], [9, 72], ...]`.
- Unknown of the solution: $X=V_A$.

## 2. The virtual work table

In the **Virtual work** tab the table lists each member read from both ends. This table adds the two rows and the springs, imposed strains and settlements.

| Contribution | $\delta_o$ in $Fb^3/EJ$ | $f$ in $b^3/EJ$ |
| --- | ---: | ---: |
| DF | −1/3 | 1/3 |
| GD | 2 | 1/3 |
| HF | 2 | 1/3 |
| GH | 2/3 | 1/3 |
| GD, curvature | 1/2 | 0 |
| GH, spring | 1/2 | 1/4 |
| GH, elongation | −1 | 0 |
| VG, settlement | −1 | 0 |
| **Total** | **10/3** | **19/12** |

$$
X=V_{A}=-\frac{40}{19}F.
$$

## 3. Results to compare

| Member | $N/F$ | $M(0)/(Fb)$ | $M(L)/(Fb)$ |
| --- | ---: | ---: | ---: |
| AB | 15/2 | 0 | 1 |
| BC | 15/2 | 1 | 2 |
| DA | −59/19 | −7 | 0 |
| EC | 0 | −1 | −2 |
| DF | −395/38 | 59/19 | 0 |
| GD | 0 | 0 | −74/19 |
| HF | −78/19 | −74/19 | 0 |
| IE | 0 | 0 | −1 |
| GH | 74/19 | 0 | 2/19 |
| HI | 0 | 4 | 0 |

![Final diagrams of axial force, shear force and bending moment](diagrammi.svg)

## 4. Section check

The **Cross-section** tab reads the internal forces in section D of beam DA, with the lower edge on the dashed side: with $b=890$ mm and $F=1270$ N they are $N=−3,944$ N, $T=8255$ N and $M=−7,912,100$ N·mm. These are the values of the solution:

| Quantity | Value |
| --- | ---: |
| $A$ | 2,934 mm² |
| $y_g$ | 34.84 mm |
| $J_u$ | 1,736,406 mm⁴ |
| $S^*$ at the point at $y=61$ mm | 25,557 mm³ |
| $\sigma_m$ | 209.0 N/mm² |
| $\sigma_c$, $\tau_c$ at point * | 117.9 and 6.750 N/mm² |
| von Mises at point * | 118.4 N/mm² |

[Tutorial index](../README.en.md)
