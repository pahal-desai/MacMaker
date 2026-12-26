# MacMaker

## What is this?

MacMaker is an open-source project that aims to make Hackintoshing simpler, more approachable, and less intimidating.
i have a simple goal: make Hackintoshing understandable even for people who have never worked with OpenCore before.
It automate things like researching compatibility, configuring OpenCore, creating EFI folders, mapping USB ports, and troubleshooting cryptic errors.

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
1. Get the executables for your os from [here](https://github.com/pahal-desai/MacMaker/releases/latest)
2. Run the executable:-
For linux users, 
```bash
cd path/to/executable
./MacMaker-1.0.0.AppImage
```
For windows users, download the exe file and double click to run it. If it gets flagged as a malware, it's a false-positive (or maybe because i dont have microsoft EV certificate)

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
Till now, AI has been used as a caltalyst. For example, to clone the UI of landing page (which I wrote myself), to the app & display the output of my python backend script to the frontend, etc.
AI has been used to help me write the licence and third party licences.

## License

See [LICENSE](LICENSE) for licensing information.

---
