**🇮🇹 Italiano** · [🇬🇧 English](README.en.md)

# 17 · Tre pattini interni e due molle

Scegli **Modelli → Tema 17** oppure **Apri** e carica [modello.json](modello.json). Il modello è la traccia **a2504a.020** di *Esercizi vari su PLV 2009-2026*, con le lettere, i carichi e l’incognita iperstatica della soluzione: ogni numero qui sotto è quello pubblicato.

![Telaio con pattini in A, D e F, molle in B e in H, cerniera a terra in C](schema.svg)

## 1. Come è inserito nell’editor

- Vincoli: carrello verticale in G, carrelli orizzontali con molla $k=4EJ/b^3$ in B e in H, cerniera a terra in C.
- Tre pattini che scorrono lungo l’asta: in D sull’asta BD, in A sull’asta EA, in F sull’asta CF.
- Cerniere in B sulle aste AB e BD, in A sull’asta CA, in H sull’asta HG, in I sulle aste FI e IH.
- Carichi: $H_I=-F$, $H_{AC}=-F$ all’estremo A di CA, $H_{GH}=-F$ all’estremo G di HG, $W_{EH}=-W$ all’estremo E di EH, $p_{HG}=-q$, $\varepsilon_{HG}=-b^2F/EJ$ e $\theta_{CF}=-bF/EJ$.
- Incognita della soluzione: $X=W_{FI}$.

## 2. Il quadro dei lavori virtuali

Nella scheda **Lavori virtuali** il quadro riporta ogni asta letta dai due estremi. La tabella somma le due righe e aggiunge molle, deformazioni impresse e cedimenti.

| Contributo | $\delta_o$ in $Fb^2/EJ$ | $f$ in $b/EJ$ |
| --- | ---: | ---: |
| AB | −2/3 | 4/3 |
| CA | 0 | 4/3 |
| EA | −1/2 | 7/3 |
| CF | 0 | 7/3 |
| EH | 0 | 1/3 |
| FI | 0 | 1/3 |
| CF, curvatura | 3/2 | 0 |
| HG, elongazione | −2 | 0 |
| HB, molla | −1/2 | 1 |
| **Totale** | **−13/6** | **9** |

$$
X=W_{FI}=\frac{13}{54}Fb.
$$

## 3. Risultati da confrontare

| Asta | $N/F$ | $M(0)/(Fb)$ | $M(L)/(Fb)$ |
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

![Diagrammi finali di normale, taglio e momento](diagrammi.svg)

## 4. Verifica della sezione

La scheda **Sezione** legge le azioni nella sezione G della trave DG, con il lembo inferiore sul tratteggio: con $b=620$ mm e $F=3980$ N valgono $N=0$ N, $T=2985$ N e $M=3 701 400$ N·mm. Sono i valori della soluzione:

| Grandezza | Valore |
| --- | ---: |
| $A$ | 1 463 mm² |
| $y_g$ | 34,89 mm |
| $J_u$ | 646 313 mm⁴ |
| $S^*$ nel punto a $y=15$ mm | 11 216 mm³ |
| $\sigma_m$ | 199,8 N/mm² |
| $\sigma_c$, $\tau_c$ nel punto * | 113,9 e 3,700 N/mm² |
| von Mises nel punto * | 114,1 N/mm² |

[Indice dei tutorial](../README.md)
