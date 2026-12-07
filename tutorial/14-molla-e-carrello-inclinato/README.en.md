[🇮🇹 Italiano](README.md) · **🇬🇧 English**

# 14 · Spring at E and inclined roller at F

Choose **Models → Exam 14** or **Open** and load [modello.json](modello.json). The model is the sheet **a2103a.002** of *Esercizi vari su PLV 2009-2026*, with the letters, loads and redundant unknown of the solution: every number below is the published one.

![Frame with bars BD and BE, a roller with a spring at E and an inclined internal roller at F](schema.svg)

## 1. How it is entered in the editor

- Supports: a horizontal roller against the wall at A, a vertical roller at B, a vertical roller at E with the spring $k_E=4EJ/b^3$.
- Internal roller at F: member BF has at F a hinge and a sliding along the 1:1 plane of the sheet (plane FB), direction $(1,1)$.
- Rotational spring $k_{CA}=4EJ/b$ between member CA and node C. BD and BE are **Bars**. Hinges at B on members AB and BF, at D on members CD and DE, at E on members DE and EF.
- Loads: $H_C=-F$, $W_F=-W$, $W_{DE}=-W$ at end D of member DE, $q_{AB}=-q$ and the curvature $\theta_{CA}=-bF/EJ$.
- Unknown of the solution: $X=W_{AC}$, the couple of node A on member CA.

## 2. The virtual work table

In the **Virtual work** tab the table lists each member read from both ends. This table adds the two rows and the springs, imposed strains and settlements.

| Contribution | $\delta_o$ in $Fb^2/EJ$ | $f$ in $b/EJ$ |
| --- | ---: | ---: |
| AB | 1/3 | 2/3 |
| CA | −1 | 1 |
| CD | −4/3 | 2/3 |
| CA, spring | −1/2 | 1/4 |
| CA, curvature | −1 | 0 |
| **Total** | **−7/2** | **31/12** |

$$
X=W_{AC}=\frac{42}{31}Fb.
$$

## 3. Results to compare

| Member | $N/F$ | $M(0)/(Fb)$ | $M(L)/(Fb)$ |
| --- | ---: | ---: | ---: |
| AB | −3 | 42/31 | 0 |
| CA | 10/31 | −20/31 | 42/31 |
| DB | 21/31 | 0 | 0 |
| CD | 3 | 20/31 | 0 |
| EF | 1/2 | 0 | −1/2 |
| BF | −1/2 | 0 | −1/2 |
| BE | −5√2/2 | 0 | 0 |
| DE | 3 | 1 | 0 |

![Final diagrams of axial force, shear force and bending moment](diagrammi.svg)

## 4. Section check

The **Cross-section** tab reads the internal forces in section D of beam DE, with the lower edge on the dashed side: with $b=570$ mm and $F=4040$ N they are $N=12,120$ N, $T=−4040$ N and $M=2,302,800$ N·mm. These are the values of the solution:

| Quantity | Value |
| --- | ---: |
| $A$ | 980 mm² |
| $y_g$ | 40.42 mm |
| $J_u$ | 449,357 mm⁴ |
| $S^*$ at the point at $y=11$ mm | 6,308 mm³ |
| $\sigma_m$ | 219.5 N/mm² |
| $\sigma_c$, $\tau_c$ at point * | 163.2 and 8.102 N/mm² |
| von Mises at point * | 163.8 N/mm² |

[Tutorial index](../README.en.md)
