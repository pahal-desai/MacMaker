# MacMaker

## What is this?

MacMaker is an open-source project that aims to make Hackintoshing simpler, more approachable, and less intimidating.

## The idea

i have a simple goal: make Hackintoshing understandable even for people who have never worked with OpenCore before.

It automate things like researching compatibility, configuring OpenCore, creating EFI folders, mapping USB ports, and troubleshooting cryptic errors.

## approach

MacMaker is intended to combine deterministic compatibility checks with clear, guided explanations.

Hardware compatibility decisions should be based on verified information and rules, not AI guesses. AI-assisted guidance may help explain documentation and troubleshooting, but it should never replace technical validation.

## tech stack

* **Python** is used for the backend
* The frontend is an **Electron** app which used **HTML**, **CSS** & **Javascript**

## how to run it on your computer

if you want to test or run this app on your computer here is how you can do it.

### stuff you need before starting
make sure you got these installed on your pc:
- [node.js](https://nodejs.org/)
- [python 3](https://www.python.org/downloads/) (if you are on windows remember to check the box that says add python to path)

### steps to run it

1. clone the repo and go inside the folder:

```bash
git clone https://github.com/pahal-desai/MacMaker.git
cd MacMaker
```

2. install node deps:

```bash
npm install
```

3. set up python virtual environment and get the packages:

- on linux:
```bash
python3 -m venv .venv
source .venv/bin/activate
pip install psutil py-cpuinfo
```
- on windows (in cmd or powershell):
```bat
python -m venv .venv
.venv\Scripts\activate
pip install psutil py-cpuinfo wmi
```

4. start the app:
```bash
npm start
```
and thats it. the app window will open up and you can click next to see your hardware specs.

### how to make the executable files

if you want to make the app into a file you can just click and open:

- for linux:
```bash
npm run build:linux
```
this makes an `.AppImage` file inside `dist` folder. you can just right click it, allow executing as program, and double click to run it.

- for windows:
```bash
npm run build:win
```
this makes a `.exe` file in `dist` folder. you can run it on windows without needing to install anything extra.

## Credits

MacMaker uses [OpCore Simplify](https://github.com/lzhoang2801/OpCore-Simplify)
for hardware analysis and OpenCore configuration.

MacMaker uses [USBToolBox](https://github.com/USBToolBox) (tool and kext)
for guided USB discovery and custom mapping.

OpCore Simplify is licensed under the BSD 3-Clause License.
USBToolBox is licensed under the MIT License.
Copyright belongs to their original authors.

See [THIRD_PARTY_LICENCES](THIRD_PARTY_LICENCES) for the full license.

## AI Usage
Let's be transparent on where and how AI is being used.
Till now, AI has been used as a caltalyst. For example, to clone the UI of landing page (which I wrote myself), to the app & display the output of my python backend script to the frontend, etc.
AI has been used to help me write the licence and third party licences.

## License

See [LICENSE](LICENSE) for licensing information.

---
