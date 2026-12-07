[🇮🇹 Italiano](README.md) · **🇬🇧 English**

# 17 · Three internal sliders and two springs

Choose **Models → Exam 17** or **Open** and load [modello.json](modello.json). The model is the sheet **a2504a.020** of *Esercizi vari su PLV 2009-2026*, with the letters, loads and redundant unknown of the solution: every number below is the published one.

![Frame with sliders at A, D and F, springs at B and at H and a pinned support at C](schema.svg)

## 1. How it is entered in the editor

- Supports: a vertical roller at G, horizontal rollers with the spring $k=4EJ/b^3$ at B and at H, a pinned support at C.
- Three sliders that slide along the member: at D on member BD, at A on member EA, at F on member CF.
- Hinges at B on members AB and BD, at A on member CA, at H on member HG, at I on members FI and IH.
- Loads: $H_I=-F$, $H_{AC}=-F$ at end A of CA, $H_{GH}=-F$ at end G of HG, $W_{EH}=-W$ at end E of EH, $p_{HG}=-q$, $\varepsilon_{HG}=-b^2F/EJ$ and $\theta_{CF}=-bF/EJ$.
- Unknown of the solution: $X=W_{FI}$.

## 2. The virtual work table

In the **Virtual work** tab the table lists each member read from both ends. This table adds the two rows and the springs, imposed strains and settlements.

| Contribution | $\delta_o$ in $Fb^2/EJ$ | $f$ in $b/EJ$ |
| --- | ---: | ---: |
| AB | −2/3 | 4/3 |
| CA | 0 | 4/3 |
| EA | −1/2 | 7/3 |
| CF | 0 | 7/3 |
| EH | 0 | 1/3 |
| FI | 0 | 1/3 |
| CF, curvature | 3/2 | 0 |
| HG, elongation | −2 | 0 |
| HB, spring | −1/2 | 1 |
| **Total** | **−13/6** | **9** |

$$
X=W_{FI}=\frac{13}{54}Fb.
$$

## 3. Results to compare

| Member | $N/F$ | $M(0)/(Fb)$ | $M(L)/(Fb)$ |
| --- | ---: | ---: | ---: |
| AB | 3/4 | −14/27 | 0 |
| CA | −55/108 | 13/27 | 0 |
| BD | 0 | 0 | 3/4 |
| EA | 0 | 20/27 | −14/27 |
| CF | 0 | −13/27 | −13/54 |
| DG | 0 | 3/4 | 3/2 |
| EH | 0 | 7/27 | −1 |
| FI | 0 | −13/54 | 0 |
| HG | −55/54 | 0 | −3/2 |
| IH | 13/54 | 0 | 1 |

![Final diagrams of axial force, shear force and bending moment](diagrammi.svg)

## 4. Section check

The **Cross-section** tab reads the internal forces in section G of beam DG, with the lower edge on the dashed side: with $b=620$ mm and $F=3980$ N they are $N=0$ N, $T=2985$ N and $M=3,701,400$ N·mm. These are the values of the solution:

| Quantity | Value |
| --- | ---: |
| $A$ | 1,463 mm² |
| $y_g$ | 34.89 mm |
| $J_u$ | 646,313 mm⁴ |
| $S^*$ at the point at $y=15$ mm | 11,216 mm³ |
| $\sigma_m$ | 199.8 N/mm² |
| $\sigma_c$, $\tau_c$ at point * | 113.9 and 3.700 N/mm² |
| von Mises at point * | 114.1 N/mm² |

[Tutorial index](../README.en.md)
