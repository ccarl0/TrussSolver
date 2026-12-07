[🇮🇹 Italiano](README.md) · **🇬🇧 English**

# 11 · Internal sliders and load on one side

Choose **Models → Exam 11** or **Open** and load [modello.json](modello.json). The model is the sheet **a1601a.001** of *Esercizi vari su PLV 2009-2026*, with the letters, loads and redundant unknown of the solution: every number below is the published one.

![Frame with internal sliders at C and at G, a rotational spring at A, a roller at D and a pinned support at F](schema.svg)

## 1. How it is entered in the editor

- **Slider at C.** Member CH has at C the connection **Slider · slides along the member**: it transmits a couple and a horizontal force and leaves the vertical sliding free.
- **Slider at G.** Member EG has at G the connection **Slider · slides across the member**: it transmits a couple and a vertical force, not the shear force.
- **Loads on one side.** $V_{CB}=-F$ is applied at end C of member BC and $W_{DE}=-W$ at end D of member DE.
- **Spring at A.** Member AB has at A a rotational spring of stiffness 4, that is $k_{AB}=4EJ/b$.
- **Distributed loads.** $q_{AB}=-q$ downwards and $p_{EG}=-q$ horizontal to the left. **Bar BE** with $\varepsilon_{BE}=-b^2F/EJ$.
- Unknown of the solution: $X=W_{AD}$.

## 2. The virtual work table

In the **Virtual work** tab the table lists each member read from both ends. This table adds the two rows and the springs, imposed strains and settlements.

| Contribution | $\delta_o$ in $Fb^2/EJ$ | $f$ in $b/EJ$ |
| --- | ---: | ---: |
| AB | 1/3 | 2/3 |
| DE | −23/6 | 2/3 |
| AD | −7/4 | 1 |
| AB, spring | 0 | 1/4 |
| BE, elongation | 1/2 | 0 |
| **Total** | **−19/4** | **31/12** |

$$
X=W_{AD}=\frac{57}{31}Fb.
$$

## 3. Results to compare

| Member | $N/F$ | $M(0)/(Fb)$ | $M(L)/(Fb)$ |
| --- | ---: | ---: | ---: |
| AB | 7/2 | 57/31 | 0 |
| BC | 7/2 | 0 | 1 |
| DE | −1 | 165/62 | 5/2 |
| FG | −7/2 | 0 | 3 |
| GH | −7/2 | 6 | 6 |
| AD | −5/62 | −57/31 | 103/62 |
| BE | −181/62 | 0 | 0 |
| CH | 0 | 1 | −6 |
| EG | −3 | 5/2 | 3 |

![Final diagrams of axial force, shear force and bending moment](diagrammi.svg)

## 4. Section check

The **Cross-section** tab reads the internal forces in section H of beam CH, with the lower edge on the dashed side: with $b=440$ mm and $F=550$ N they are $N=0$ N, $T=−1925.0$ N and $M=−1,452,000$ N·mm. These are the values of the solution:

| Quantity | Value |
| --- | ---: |
| $A$ | 612 mm² |
| $y_g$ | 32.65 mm |
| $J_u$ | 225,968 mm⁴ |
| $S^*$ at the point at $y=8$ mm | 3,510 mm³ |
| $\sigma_m$ | −209.8 N/mm² |
| $\sigma_c$, $\tau_c$ at point * | −158.4 and 4.983 N/mm² |
| von Mises at point * | 158.6 N/mm² |

[Tutorial index](../README.en.md)
