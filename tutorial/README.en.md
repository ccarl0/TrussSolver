[🇮🇹 Italiano](README.md) · **🇬🇧 English**

# Worked exams

Each exam opens from the **Models** menu of the editor, or with **Open** by choosing the `modello.json` file in its folder. Press **Solve** and compare the result tabs with the values given in the guide.

| Exam | What it shows | Unknown |
| --- | --- | --- |
| [1 · Free frame with bar BE](01-telaio-con-biella/README.en.md) · a1905a.053 | Structure without supports, thermal elongation, change of the unknown | W_BC = −13/16 Fb |
| [2 · Inclined roller and rotational spring](02-telaio-con-molla/README.en.md) · a1904a.059 | Internal roller on an inclined plane, spring in the PVW, cross-section with sloping sides | W_CD = −1/14 Fb |
| [8 · Double pendulum and translational spring](08-doppio-pendolo-e-molla/README.en.md) · a1803a.061 | Double-pendulum support, elastic support, thermal curvature | W_D = −73/66 Fb |
| [11 · Internal sliders](11-pattini-interni/README.en.md) · a1601a.001 | Sliders between members, loads on one side of the node | W_AD = 57/31 Fb |
| [13 · Imposed settlement](13-cedimento-imposto/README.en.md) · a1603a.094 | Settlement of a support, force unknown, length √5 b | H_I = −4/5 F |
| [Frame with diagonal AB and spring at I](telaio-diagonale-ab/README.en.md) · a2001a.148 | Vertical internal roller, sliders, rotational spring, thermal curvature | W_FI = −31/63 Fb |
| [14 · Spring at E and inclined roller at F](14-molla-e-carrello-inclinato/README.en.md) · a2103a.002 | Translational spring, inclined internal roller, bars | W_AC = 42/31 Fb |
| [15 · Inclined roller at H and two springs](15-carrello-inclinato-e-due-molle/README.en.md) · a2204a.040 | Roller on an inclined plane, two springs, force unknown | H_B = 171/275 F |
| [16 · Settlement at F and internal roller at C](16-cedimento-e-carrello-interno/README.en.md) · a2302b.199 | Imposed settlement, internal roller, rotational spring | V_G = −27/2 F |
| [17 · Three internal sliders and two springs](17-tre-pattini/README.en.md) · a2504a.020 | Three internal sliders, two springs, elongation and curvature | W_FI = 13/54 Fb |
| [18 · Settlement at G, sliders and pointed section](18-cedimento-e-sezione-a-punta/README.en.md) · a2506b.041 | Imposed settlement, sliders, section with a pointed bottom | V_A = −40/19 F |

Each model is a sheet of *Esercizi vari su PLV 2009-2026*: letters, loads, unknown and section are those of the sheet, and every guide gives the values of the published solution.

## How to read schemes and results

- $F$ is the reference force, $b$ the reference length and $EJ$ the bending stiffness. $W=Fb$ is the reference couple and $q=F/b$ the reference distributed load.
- The two letters of a member give its direction of travel: on CA the abscissa $x$ starts at C and grows towards A.
- The dashed side lies on the right of someone travelling along the member and marks the fibres in tension for a **positive moment**. The bending moment diagram is drawn on the side of the fibres in tension.
- $W_{AB}$ is the couple that node A transmits to member AB, positive if anticlockwise. $H$ and $V$ are positive to the right and upwards.
- The ordinates of the diagrams are multiples of $F$ for axial and shear force and of $Fb$ for the bending moment.

In the **Virtual work** tab the virtual work table lists each member read from both ends, for example CA and AC. The two rows describe the same diagram and give the same integral.

[Back to the project](../README.en.md)
