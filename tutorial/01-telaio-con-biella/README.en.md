[🇮🇹 Italiano](README.md) · **🇬🇧 English**

# 1 · Free frame with bar BE

Choose **Models → Exam 1** or **Open** and load [modello.json](modello.json). The model is the sheet **a1905a.053** of *Esercizi vari su PLV 2009-2026*, with the letters, loads and redundant unknown of the solution: every number below is the published one.

![Closed frame with hinges at C, D and H, the bar BE and the loads of the sheet](schema.svg)

## 1. How it is entered in the editor

- Closed frame $2b$ wide and $4b$ high, with no supports on the ground. The loads are self-balanced: the solver locks the three rigid-body motions with auxiliary restraints, which carry no force.
- Hinges at C on member BC, at D on member AD and at H on member EH. BE is a **Bar** with the thermal elongation $\varepsilon_{BE}=2b^2F/EJ$, that is `eps: 2`.
- Loads of the sheet: $H_B=3F$, $H_C=-2F$, $H_G=-F$, the couple $W_F=-7W$, $q_{CF}=-5q$ downwards and $q_{DG}=5q$ upwards.
- Unknown of the solution: $X=W_{BC}$, the couple of node B on member BC, chosen in **Unknown to release**.

## 2. The virtual work table

In the **Virtual work** tab the table lists each member read from both ends. This table adds the two rows and the springs, imposed strains and settlements.

| Contribution | $\delta_o$ in $Fb^2/EJ$ | $f$ in $b/EJ$ |
| --- | ---: | ---: |
| AB | 1/12 | 2/3 |
| BC | 0 | 2/3 |
| GE | 41/12 | 2/3 |
| EH | 8/3 | 2/3 |
| BE, elongation | −4 | 0 |
| **Total** | **13/6** | **8/3** |

$$
X=W_{BC}=-\frac{13}{16}Fb.
$$

## 3. Results to compare

| Member | $N/F$ | $M(0)/(Fb)$ | $M(L)/(Fb)$ |
| --- | ---: | ---: | ---: |
| AB | −1/4 | −1/4 | 13/16 |
| BC | −1/4 | 13/16 | 0 |
| AD | −17/32 | 1/4 | 0 |
| BE | −33/16 | 0 | 0 |
| CF | 51/32 | 0 | −9/4 |
| DG | −17/32 | 0 | 9/4 |
| FH | 51/32 | 19/4 | 0 |
| GE | −19/4 | 9/4 | 51/16 |
| EH | −19/4 | 51/16 | 0 |

![Final diagrams of axial force, shear force and bending moment](diagrammi.svg)

## 4. Section check

The **Cross-section** tab reads the internal forces in section F of beam FH, with the lower edge on the dashed side: with $b=520$ mm and $F=1280$ N they are $N=2,040$ N, $T=−6080$ N and $M=3,161,600$ N·mm. These are the values of the solution:

| Quantity | Value |
| --- | ---: |
| $A$ | 973 mm² |
| $y_g$ | 36.06 mm |
| $J_u$ | 502,361 mm⁴ |
| $S^*$ at the point at $y=15$ mm | 8,695 mm³ |
| $\sigma_m$ | 229.0 N/mm² |
| $\sigma_c$, $\tau_c$ at point * | 134.6 and 15.03 N/mm² |
| von Mises at point * | 137.1 N/mm² |

**Check with another unknown.** In **Whole model → Unknown to release** choose N_BE and press **Solve** again. Now $X=N_{BE}=-33/16F$. Primary and unit-load structures change, the final diagrams stay the same.

[Tutorial index](../README.en.md)
