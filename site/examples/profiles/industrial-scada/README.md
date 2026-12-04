# nook · Bench telemetry

![Station 04](https://img.shields.io/badge/STATION-04-CD8B21?style=for-the-badge) ![Data mode: simulator](https://img.shields.io/badge/DATA%20MODE-SIMULATOR-CD8B21?style=for-the-badge) ![Active alarms: one](https://img.shields.io/badge/ACTIVE%20ALARMS-01-C8712C?style=for-the-badge)

Nook records readings from the workshop test bench and replays a run in the browser.

## Station overview

<pre>
        V-04                         M-02                       T-04
   ┏━━━━━━━━━━━┓                ┏━━━━━━━━━━━┓               ┏━━━━━━━━━━━━┓
   ┃  AIR IN   ┣━━━━━━━━━━━━━━━▶┃  BENCH    ┣━━━━━━━━━━━━━━▶┃  EXHAUST   ┃
   ┃  2.4 bar  ┃                ┃  RUN      ┃               ┃  54 °C     ┃
   ┗━━━━━━━━━━━┛                ┗━━━━━━━━━━━┛               ┗━━━━━━━━━━━━┛
      IN RANGE                       ACTIVE                       HIGH
</pre>

| Channel | Signal | Last read | State |
| :--- | :--- | :--- | :--- |
| PT-04 | Inlet pressure | 2.4 bar | In range |
| TT-04 | Exhaust temperature | 54 °C | Above threshold |
| DI-12 | Guard switch | Closed | In range |

**Latest event** · TT-04 crossed the 52 °C threshold during the simulated run. [See the station overview](#station-overview).
