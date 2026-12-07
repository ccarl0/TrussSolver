**🇮🇹 Italiano** · [🇬🇧 English](README.en.md)

# 11 · Pattini interni e carico su un lato

Scegli **Modelli → Tema 11** oppure **Apri** e carica [modello.json](modello.json). Il modello è la traccia **a1601a.001** di *Esercizi vari su PLV 2009-2026*, con le lettere, i carichi e l’incognita iperstatica della soluzione: ogni numero qui sotto è quello pubblicato.

![Telaio con pattini interni in C e in G, molla rotazionale in A, carrello in D e cerniera a terra in F](schema.svg)

## 1. Come è inserito nell’editor

- **Pattino in C.** L’asta CH ha in C il collegamento **Pattino · scorre lungo l’asta**: trasmette coppia e forza orizzontale, lascia libero lo scorrimento verticale.
- **Pattino in G.** L’asta EG ha in G il collegamento **Pattino · scorre di traverso all’asta**: trasmette coppia e forza verticale, non il taglio.
- **Carichi su un lato.** $V_{CB}=-F$ è applicata all’estremo C dell’asta BC e $W_{DE}=-W$ all’estremo D dell’asta DE.
- **Molla in A.** L’asta AB ha in A una molla rotazionale di rigidezza 4, cioè $k_{AB}=4EJ/b$.
- **Carichi distribuiti.** $q_{AB}=-q$ verso il basso e $p_{EG}=-q$ orizzontale verso sinistra. **Biella BE** con $\varepsilon_{BE}=-b^2F/EJ$.
- Incognita della soluzione: $X=W_{AD}$.

## 2. Il quadro dei lavori virtuali

Nella scheda **Lavori virtuali** il quadro riporta ogni asta letta dai due estremi. La tabella somma le due righe e aggiunge molle, deformazioni impresse e cedimenti.

| Contributo | $\delta_o$ in $Fb^2/EJ$ | $f$ in $b/EJ$ |
| --- | ---: | ---: |
| AB | 1/3 | 2/3 |
| DE | −23/6 | 2/3 |
| AD | −7/4 | 1 |
| AB, molla | 0 | 1/4 |
| BE, elongazione | 1/2 | 0 |
| **Totale** | **−19/4** | **31/12** |

$$
X=W_{AD}=\frac{57}{31}Fb.
$$

## 3. Risultati da confrontare

| Asta | $N/F$ | $M(0)/(Fb)$ | $M(L)/(Fb)$ |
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

![Diagrammi finali di normale, taglio e momento](diagrammi.svg)

## 4. Verifica della sezione

La scheda **Sezione** legge le azioni nella sezione H della trave CH, con il lembo inferiore sul tratteggio: con $b=440$ mm e $F=550$ N valgono $N=0$ N, $T=−1925,0$ N e $M=−1 452 000$ N·mm. Sono i valori della soluzione:

| Grandezza | Valore |
| --- | ---: |
| $A$ | 612 mm² |
| $y_g$ | 32,65 mm |
| $J_u$ | 225 968 mm⁴ |
| $S^*$ nel punto a $y=8$ mm | 3 510 mm³ |
| $\sigma_m$ | −209,8 N/mm² |
| $\sigma_c$, $\tau_c$ nel punto * | −158,4 e 4,983 N/mm² |
| von Mises nel punto * | 158,6 N/mm² |

[Indice dei tutorial](../README.md)
