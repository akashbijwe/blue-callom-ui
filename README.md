# Navax AI client website demos

Redesigned website demos built by [Navax AI](https://navax-ai.com/) for prospective clients. Each demo is a standalone Next.js app in its own folder, deployed to Vercel with that folder set as the project root directory.

| # | Client | Folder | Old website | New website (demo) |
|---|--------|--------|-------------|--------------------|
| 1 | BlueCallom | [`blue-callom-ui/`](./blue-callom-ui) | [bluecallom.ai](https://bluecallom.ai/) | [blue-callom-ui.vercel.app](https://blue-callom-ui.vercel.app/) |
| 2 | UClean | [`uclean.in/`](./uclean.in) | [uclean.in](https://uclean.in/) | [ucleanin.vercel.app](https://ucleanin.vercel.app/) |
| 3 | Tumbledry | [`tumbledry.in/`](./tumbledry.in) | [tumbledry.in](https://tumbledry.in/) | [tumbledryin.vercel.app](https://tumbledryin.vercel.app/) |
| 4 | Clezo | [`clezo.in/`](./clezo.in) | [clezo.in](https://clezo.in/) | [https://clezoin.vercel.app](https://clezoin.vercel.app/) |
| 5 | Fabrico | [`fabrico.in/`](./fabrico.in) | [fabrico.in](https://fabrico.in/) | [fabricoin.vercel.app](https://fabricoin.vercel.app/) |
| 6 | Revivo | [`revivo.in/`](./revivo.in) | [revivo.in](https://revivo.in/) | [revivoin.vercel.app](https://revivoin.vercel.app/) |
| 7 | Cremmjoy | [`cremmjoy.com/`](./cremmjoy.com) | [cremmjoy.com](https://www.cremmjoy.com/) | [cremmjoycom.vercel.app](https://cremmjoycom.vercel.app/) |
| 8 | E3 Energy Solution | [`e3energysolution.com/`](./e3energysolution.com) | [e3energysolution.com](https://www.e3energysolution.com/) | [e3energysolutioncom.vercel.app](https://e3energysolutioncom.vercel.app/) |
| 9 | Aerial Vantage | [`aerialvantage.us/`](./aerialvantage.us) | [aerialvantage.us](https://aerialvantage.us/) | [aerialvantageus.vercel.app](https://aerialvantageus.vercel.app/) |
| 10 | Vroom Power | [`vroom-power.com/`](./vroom-power.com) | [vroom-power.com](https://www.vroom-power.com/) | [vroom-powercom.vercel.app](https://vroom-powercom.vercel.app/) |
| 11 | SMARTCharts | [`mysmartcharts.com/`](./mysmartcharts.com) | [mysmartcharts.com](https://www.mysmartcharts.com/) | [mysmartchartscom.vercel.app](https://mysmartchartscom.vercel.app/) |
| 12 | Verden Logistics | [`verdenlogistics.com/`](./verdenlogistics.com) | [verdenlogistics.com](https://verdenlogistics.com/) | _Not deployed yet_ |
| 13 | Shah Movers | [`shahmovers.com/`](./shahmovers.com) | [shahmovers.com](https://www.shahmovers.com/) | _Not deployed yet_ |
| 8 | E3 Energy Solution | [`e3energysolution.com/`](./e3energysolution.com) | [e3energysolution.com](https://www.e3energysolution.com/) | [https://e3energysolutioncom.vercel.app/](https://e3energysolutioncom.vercel.app/) |
| 9 | Aerial Vantage | [`aerialvantage.us/`](./aerialvantage.us) | [aerialvantage.us](https://aerialvantage.us/) | [https://aerialvantageus.vercel.app/](https://aerialvantageus.vercel.app/) |
| 10 | Vroom Power | [`vroom-power.com/`](./vroom-power.com) | [vroom-power.com](https://www.vroom-power.com/) | [https://vroom-powercom.vercel.app/](https://vroom-powercom.vercel.app/) |
| 11 | SMARTCharts | [`mysmartcharts.com/`](./mysmartcharts.com) | [mysmartcharts.com](https://www.mysmartcharts.com/) | [https://mysmartchartscom.vercel.app/](https://mysmartchartscom.vercel.app/) |

Other files: [`prospects.xlsx`](./prospects.xlsx) is the prospect list, and [`CLAUDE.md`](./CLAUDE.md) holds the outreach rules.

## Running a demo locally

```bash
cd <folder>
npm install
npm run dev
```

## Deploying

Create a Vercel project for the repository and set its **Root Directory** to the client folder (for example `fabrico.in`).
