**🇮🇹 Italiano** · [🇬🇧 English](README.en.md)

# 2 · Carrello inclinato e molla rotazionale

Scegli **Modelli → Tema 2** oppure **Apri** e carica [modello.json](modello.json). Il modello è la traccia **a1904a.059** di *Esercizi vari su PLV 2009-2026*, con le lettere, i carichi e l’incognita iperstatica della soluzione: ogni numero qui sotto è quello pubblicato.

![Telaio con carrello interno inclinato in E, molla rotazionale in B, carrelli in A, D e G](schema.svg)

## 1. Come è inserito nell’editor

- Vincoli a terra: carrello verticale in A, carrelli orizzontali contro la parete in D e in G.
- Carrello interno in E: l’asta EF ha in E il collegamento **Carrello su piano inclinato**, con il piano 1:1 della traccia, direzione $(1,-1)$.
- Molla rotazionale $k_{BD}=3EJ/b$ fra l’asta BD e il nodo B. Cerniere in A sulle aste AB e AC, in D sulle aste CD e DG.
- Carichi su un lato del nodo: $H_{AC}=-F$ all’estremo A di AC e $H_{EC}=-F$ all’estremo E di CE. Poi $W_C=-W$, $q_{EF}=-q$ ed elongazione $\varepsilon_{AC}=-b^2F/EJ$.
- Incognita della soluzione: $X=W_{CD}$.

## 2. Il quadro dei lavori virtuali

Nella scheda **Lavori virtuali** il quadro riporta ogni asta letta dai due estremi. La tabella somma le due righe e aggiunge molle, deformazioni impresse e cedimenti.

| Contributo | $\delta_o$ in $Fb^2/EJ$ | $f$ in $b/EJ$ |
| --- | ---: | ---: |
| AB | 0 | 2/3 |
| CD | 0 | 2/3 |
| BD | 0 | 1/3 |
| AC | −1/3 | 1/3 |
| BD, molla | 0 | 1/3 |
| AC, elongazione | 1/2 | 0 |
| **Totale** | **1/6** | **7/3** |

$$
X=W_{CD}=-\frac{1}{14}Fb.
$$

## 3. Risultati da confrontare

| Asta | $N/F$ | $M(0)/(Fb)$ | $M(L)/(Fb)$ |
| --- | ---: | ---: | ---: |
| AB | −1/14 | 0 | 1/14 |
| CD | 43/14 | 1/14 | 0 |
| EF | −1 | 0 | 1/2 |
| FG | −1 | 1/2 | 1/2 |
| BD | −1/28 | 1/14 | 0 |
| DG | 0 | 0 | −1/2 |
| AC | −27/28 | 0 | 15/14 |
| CE | −1 | 2 | 0 |

![Diagrammi finali di normale, taglio e momento](diagrammi.svg)

## 4. Verifica della sezione

La scheda **Sezione** legge le azioni nella sezione C della trave CE, con il lembo inferiore sul tratteggio: con $b=790$ mm e $F=1660$ N valgono $N=−1 660$ N, $T=−3320$ N e $M=2 622 800$ N·mm. Sono i valori della soluzione:

| Grandezza | Valore |
| --- | ---: |
| $A$ | 996 mm² |
| $y_g$ | 24,73 mm |
| $J_u$ | 312 739 mm⁴ |
| $S^*$ nel punto a $y=40$ mm | 6 603 mm³ |
| $\sigma_m$ | −238,8 N/mm² |
| $\sigma_c$, $\tau_c$ nel punto * | −129,7 e 5,842 N/mm² |
| von Mises nel punto * | 130,1 N/mm² |

[Indice dei tutorial](../README.md)
