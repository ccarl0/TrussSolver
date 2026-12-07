[🇮🇹 Italiano](README.md) · **🇬🇧 English**

# 2 · Inclined roller and rotational spring

Choose **Models → Exam 2** or **Open** and load [modello.json](modello.json). The model is the sheet **a1904a.059** of *Esercizi vari su PLV 2009-2026*, with the letters, loads and redundant unknown of the solution: every number below is the published one.

![Frame with an inclined internal roller at E, a rotational spring at B and rollers at A, D and G](schema.svg)

## 1. How it is entered in the editor

- Ground supports: a vertical roller at A, horizontal rollers against the wall at D and at G.
- Internal roller at E: member EF has at E the connection **Roller on an inclined plane**, with the 1:1 plane of the sheet, direction $(1,-1)$.
- Rotational spring $k_{BD}=3EJ/b$ between member BD and node B. Hinges at A on members AB and AC, at D on members CD and DG.
- Loads on one side of a node: $H_{AC}=-F$ at end A of AC and $H_{EC}=-F$ at end E of CE. Then $W_C=-W$, $q_{EF}=-q$ and the elongation $\varepsilon_{AC}=-b^2F/EJ$.
- Unknown of the solution: $X=W_{CD}$.

## 2. The virtual work table

In the **Virtual work** tab the table lists each member read from both ends. This table adds the two rows and the springs, imposed strains and settlements.

| Contribution | $\delta_o$ in $Fb^2/EJ$ | $f$ in $b/EJ$ |
| --- | ---: | ---: |
| AB | 0 | 2/3 |
| CD | 0 | 2/3 |
| BD | 0 | 1/3 |
| AC | −1/3 | 1/3 |
| BD, spring | 0 | 1/3 |
| AC, elongation | 1/2 | 0 |
| **Total** | **1/6** | **7/3** |

$$
X=W_{CD}=-\frac{1}{14}Fb.
$$

## 3. Results to compare

| Member | $N/F$ | $M(0)/(Fb)$ | $M(L)/(Fb)$ |
| --- | ---: | ---: | ---: |
| AB | −1/14 | 0 | 1/14 |
| CD | 43/14 | 1/14 | 0 |
| EF | −1 | 0 | 1/2 |
| FG | −1 | 1/2 | 1/2 |
| BD | −1/28 | 1/14 | 0 |
| DG | 0 | 0 | −1/2 |
| AC | −27/28 | 0 | 15/14 |
| CE | −1 | 2 | 0 |

![Final diagrams of axial force, shear force and bending moment](diagrammi.svg)

## 4. Section check

The **Cross-section** tab reads the internal forces in section C of beam CE, with the lower edge on the dashed side: with $b=790$ mm and $F=1660$ N they are $N=−1,660$ N, $T=−3320$ N and $M=2,622,800$ N·mm. These are the values of the solution:

| Quantity | Value |
| --- | ---: |
| $A$ | 996 mm² |
| $y_g$ | 24.73 mm |
| $J_u$ | 312,739 mm⁴ |
| $S^*$ at the point at $y=40$ mm | 6,603 mm³ |
| $\sigma_m$ | −238.8 N/mm² |
| $\sigma_c$, $\tau_c$ at point * | −129.7 and 5.842 N/mm² |
| von Mises at point * | 130.1 N/mm² |

[Tutorial index](../README.en.md)
