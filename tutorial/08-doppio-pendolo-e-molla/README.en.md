[🇮🇹 Italiano](README.md) · **🇬🇧 English**

# 8 · Double pendulum and translational spring

Choose **Models → Exam 8** or **Open** and load [modello.json](modello.json). The model is the sheet **a1803a.061** of *Esercizi vari su PLV 2009-2026*, with the letters, loads and redundant unknown of the solution: every number below is the published one.

![Frame with the inclined member AB, a double pendulum at D and a roller with a spring at E](schema.svg)

## 1. How it is entered in the editor

- Supports: a roller on the ground at A, a double pendulum at D that slides horizontally (**Double pendulum**, reactions V and W), a roller against the wall at E with the spring $k_E=4EJ/b^3$.
- Member AB, $5b$ long, has the thermal curvature $\theta_{AB}=-bF/EJ$, positive when convex on the right going from A.
- Hinges at C on member FC, at E on members DE and HE, at G on member FG.
- Loads: $H_{AB}=-4F$ at end A of AB, $W_F=-W$ and $q_{GH}=-q$.
- Unknown of the solution: $X=W_D$, the couple of the double pendulum.

## 2. The virtual work table

In the **Virtual work** tab the table lists each member read from both ends. This table adds the two rows and the springs, imposed strains and settlements.

| Contribution | $\delta_o$ in $Fb^2/EJ$ | $f$ in $b/EJ$ |
| --- | ---: | ---: |
| AB | 15/4 | 5/12 |
| BC | 25/8 | 19/24 |
| CD | −31/12 | 37/24 |
| AB, curvature | −5/4 | 0 |
| **Total** | **73/24** | **11/4** |

$$
X=W_{D}=-\frac{73}{66}Fb.
$$

## 3. Results to compare

| Member | $N/F$ | $M(0)/(Fb)$ | $M(L)/(Fb)$ |
| --- | ---: | ---: | ---: |
| AB | 3879/880 | 0 | 521/132 |
| BC | 4 | 521/132 | −7/88 |
| CD | 37/10 | −7/88 | −152/33 |
| DE | 37/10 | −7/2 | 0 |
| FC | 1/4 | 3/2 | 0 |
| FG | 3/10 | −1/2 | 0 |
| GH | 3/10 | 0 | −3/2 |
| HE | 7/4 | −3/2 | 0 |

![Final diagrams of axial force, shear force and bending moment](diagrammi.svg)

## 4. Section check

The **Cross-section** tab reads the internal forces in section D of beam DE, with the lower edge on the dashed side: with $b=180$ mm and $F=2330$ N they are $N=8,621$ N, $T=4077.5$ N and $M=−1,467,900$ N·mm. These are the values of the solution:

| Quantity | Value |
| --- | ---: |
| $A$ | 840 mm² |
| $y_g$ | 18.55 mm |
| $J_u$ | 261,182 mm⁴ |
| $S^*$ at the point at $y=45$ mm | 4,355 mm³ |
| $\sigma_m$ | 209.5 N/mm² |
| $\sigma_c$, $\tau_c$ at point * | 158.9 and 11.33 N/mm² |
| von Mises at point * | 160.1 N/mm² |

[Tutorial index](../README.en.md)
