**🇮🇹 Italiano** · [🇬🇧 English](README.en.md)

# 1 · Telaio libero con biella BE

Scegli **Modelli → Tema 1** oppure **Apri** e carica [modello.json](modello.json). Il modello è la traccia **a1905a.053** di *Esercizi vari su PLV 2009-2026*, con le lettere, i carichi e l’incognita iperstatica della soluzione: ogni numero qui sotto è quello pubblicato.

![Telaio chiuso con le cerniere in C, D e H, la biella BE e i carichi della traccia](schema.svg)

## 1. Come è inserito nell’editor

- Telaio chiuso largo $2b$ e alto $4b$, senza vincoli a terra. I carichi sono autoequilibrati: il solutore blocca i tre moti rigidi con vincoli ausiliari, che risultano scarichi.
- Cerniere in C sull’asta BC, in D sull’asta AD e in H sull’asta EH. BE è una **Biella** con elongazione termica $\varepsilon_{BE}=2b^2F/EJ$, cioè `eps: 2`.
- Carichi della traccia: $H_B=3F$, $H_C=-2F$, $H_G=-F$, la coppia $W_F=-7W$, $q_{CF}=-5q$ verso il basso e $q_{DG}=5q$ verso l’alto.
- Incognita della soluzione: $X=W_{BC}$, la coppia del nodo B sull’asta BC, scelta in **Incognita da rilasciare**.

## 2. Il quadro dei lavori virtuali

Nella scheda **Lavori virtuali** il quadro riporta ogni asta letta dai due estremi. La tabella somma le due righe e aggiunge molle, deformazioni impresse e cedimenti.

| Contributo | $\delta_o$ in $Fb^2/EJ$ | $f$ in $b/EJ$ |
| --- | ---: | ---: |
| AB | 1/12 | 2/3 |
| BC | 0 | 2/3 |
| GE | 41/12 | 2/3 |
| EH | 8/3 | 2/3 |
| BE, elongazione | −4 | 0 |
| **Totale** | **13/6** | **8/3** |

$$
X=W_{BC}=-\frac{13}{16}Fb.
$$

## 3. Risultati da confrontare

| Asta | $N/F$ | $M(0)/(Fb)$ | $M(L)/(Fb)$ |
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

![Diagrammi finali di normale, taglio e momento](diagrammi.svg)

## 4. Verifica della sezione

La scheda **Sezione** legge le azioni nella sezione F della trave FH, con il lembo inferiore sul tratteggio: con $b=520$ mm e $F=1280$ N valgono $N=2 040$ N, $T=−6080$ N e $M=3 161 600$ N·mm. Sono i valori della soluzione:

| Grandezza | Valore |
| --- | ---: |
| $A$ | 973 mm² |
| $y_g$ | 36,06 mm |
| $J_u$ | 502 361 mm⁴ |
| $S^*$ nel punto a $y=15$ mm | 8 695 mm³ |
| $\sigma_m$ | 229,0 N/mm² |
| $\sigma_c$, $\tau_c$ nel punto * | 134,6 e 15,03 N/mm² |
| von Mises nel punto * | 137,1 N/mm² |

**Controllo con un’altra incognita.** In **Modello completo → Incognita da rilasciare** scegli N_BE e premi di nuovo **Calcola**. Ora $X=N_{BE}=-33/16F$. Principale e servizio cambiano, i diagrammi finali restano gli stessi.

[Indice dei tutorial](../README.md)
