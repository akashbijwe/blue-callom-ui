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
| 12 | Verden Logistics | [`verdenlogistics.com/`](./verdenlogistics.com) | [verdenlogistics.com](https://verdenlogistics.com/) | [https://verdenlogisticscom.vercel.app/](https://verdenlogisticscom.vercel.app/) |
| 13 | Shah Movers | [`shahmovers.com/`](./shahmovers.com) | [shahmovers.com](https://www.shahmovers.com/) | [https://shahmoverscom.vercel.app/](https://shahmoverscom.vercel.app/) |
| 14 | Reesha Dubai | [`reeshadubai.com/`](./reeshadubai.com) | [reeshadubai.com](https://reeshadubai.com/) | [https://reeshadubaicom.vercel.app/](https://reeshadubaicom.vercel.app/) |
| 15 | Primex 24/7 | [`primex247.ae/`](./primex247.ae) | [primex247.ae](https://primex247.ae/) | [https://primex247ae.vercel.app/](https://primex247ae.vercel.app/) |
| 16 | Fixwell | [`fixwell.ae/`](./fixwell.ae) | [fixwell.ae](https://fixwell.ae/) | [https://fixwellae.vercel.app/](https://fixwellae.vercel.app/) |
| 17 | MD Aishwaryam | [`mdaishwaryam.com/`](./mdaishwaryam.com) | [mdaishwaryam.com](https://www.mdaishwaryam.com/) | _Not deployed yet_ |
| 18 | Dubai Wall Paint Services | [`dubaiwallpaintservices.com/`](./dubaiwallpaintservices.com) | [dubaiwallpaintservices.com](https://dubaiwallpaintservices.com/) | _Not deployed yet_ |
| 19 | Handyman Services Dubai | [`handyman-services-dubai.com/`](./handyman-services-dubai.com) | [handyman-services-dubai.com](https://handyman-services-dubai.com/) | _Not deployed yet_ |
| 20 | Movers in Dubai | [`moversindubai.net/`](./moversindubai.net) | [moversindubai.net](https://moversindubai.net/) | _Not deployed yet_ |
| 21 | EFSME | [`efsme.com/`](./efsme.com) | [efsme.com](https://efsme.com/) | _Not deployed yet_ |
| 22 | Red Rock Real Estate | [`redrockre.ae/`](./redrockre.ae) | [redrockre.ae](https://redrockre.ae/) | _Not deployed yet_ |
| 23 | Fit Out Bureau | [`fitoutbureau.com/`](./fitoutbureau.com) | [fitoutbureau.com](https://www.fitoutbureau.com/) | _Not deployed yet_ |
| 24 | Shah Movers v2 (Hallmark redesign) | [`shahmovers.com-v2/`](./shahmovers.com-v2) | [shahmovers.com](https://www.shahmovers.com/) | _Not deployed yet_ |

Other files: [`prospects.xlsx`](./prospects.xlsx) is the prospect list, and [`CLAUDE.md`](./CLAUDE.md) holds the outreach rules.

## Running a demo locally

```bash
cd <folder>
npm install
npm run dev
```

## Deploying

Create a Vercel project for the repository and set its **Root Directory** to the client folder (for example `fabrico.in`).
