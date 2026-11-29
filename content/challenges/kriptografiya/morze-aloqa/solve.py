from pathlib import Path

FILES_DIR = Path(__file__).resolve().parent / "files"
REV_MORSE = {
    "-----": "0",
    ".----": "1",
    "..---": "2",
    "...--": "3",
    "....-": "4",
    ".....": "5",
    "-....": "6",
    "--...": "7",
    "---..": "8",
    "----.": "9",
    ".-": "a",
    "-...": "b",
    "-.-.": "c",
    "-..": "d",
    ".": "e",
    "..-.": "f",
}


def main() -> None:
    nibbles = []
    for line in (FILES_DIR / "radio.log").read_text(encoding="utf-8").splitlines():
        parts = line.split()
        if len(parts) == 3 and parts[1] == "MORZE":
            nibbles.append(REV_MORSE[parts[2]])
    print(bytes.fromhex("".join(nibbles)).decode("utf-8"))


if __name__ == "__main__":
    main()
